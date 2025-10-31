import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../services/api";
import { initSocket } from "../../sockets/socket";

export const login = createAsyncThunk("auth/login", async (creds, thunkAPI) => {
  try {
    const res = await api.post("/auth/login", creds);
    return res.data;
  } catch (err) {
    return thunkAPI.rejectWithValue(err.response?.data || { message: err.message });
  }
});

export const fetchCurrentUser = createAsyncThunk("auth/me", async (_, thunkAPI) => {
  try {
    const res = await api.get("/auth/me");
    return res.data;
  } catch (err) {
    return thunkAPI.rejectWithValue(err.response?.data || { message: err.message });
  }
});

export const refreshUser = createAsyncThunk("auth/refreshUser", async (_, thunkAPI) => {
  try {
    const res = await api.get("/auth/me");
    return res.data;
  } catch (err) {
    return thunkAPI.rejectWithValue(err.response?.data || { message: err.message });
  }
});

const initialState = {
  user: null,
  token: null,
  permissions: [],
  status: "idle",
};

function derivePermissions(user) {
  if (!user || !user.roles) return [];
  const set = new Set();
  user.roles.forEach((r) => r.permissions?.forEach((p) => set.add(p.name)));
  return Array.from(set);
}

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    logout(state) {
      state.user = null;
      state.token = null;
      state.permissions = [];
      state.status = "idle";
      localStorage.removeItem("auth");
    },
    setToken(state, action) {
      state.token = action.payload;
    },
    restoreAuth(state, action) {
      Object.assign(state, action.payload);
      state.status = "restored";
      if (state.user?._id) initSocket(state.user._id);
    },
  },
  extraReducers: (builder) => {
    builder.addCase(login.fulfilled, (state, action) => {
      const { token, user, permissions } = action.payload;
      state.user = user;
      state.token = token;
      state.permissions = permissions || derivePermissions(user);
      state.status = "succeeded";
      localStorage.setItem(
        "auth",
        JSON.stringify({
          token: state.token,
          user: state.user,
          permissions: state.permissions,
        })
      );
      if (user?._id) initSocket(user._id);
    });

    builder.addCase(login.rejected, (state) => {
      state.status = "failed";
    });

    builder.addCase(fetchCurrentUser.fulfilled, (state, action) => {
      const { user, permissions } = action.payload;
      state.user = user;
      state.permissions = permissions || derivePermissions(user);
      state.status = "fetched";
      if (user?._id) initSocket(user._id);
    });

    builder.addCase(refreshUser.fulfilled, (state, action) => {
      const { user, permissions } = action.payload;
      state.user = user;
      state.permissions = permissions || derivePermissions(user);
      const saved = JSON.parse(localStorage.getItem("auth") || "{}");
      localStorage.setItem(
        "auth",
        JSON.stringify({
          ...saved,
          user: state.user,
          permissions: state.permissions,
        })
      );
      if (user?._id) initSocket(user._id);
    });

    builder.addCase(refreshUser.rejected, (state, action) => {
      console.warn("Failed to refresh user:", action.payload?.message);
    });
  },
});

export const { logout, setToken, restoreAuth } = authSlice.actions;
export default authSlice.reducer;

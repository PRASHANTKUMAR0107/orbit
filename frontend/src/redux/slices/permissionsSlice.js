import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../services/api";

export const fetchPermissions = createAsyncThunk("permissions/fetch", async () => {
  const res = await api.get("/permissions");
  return res.data;
});

const permsSlice = createSlice({
  name: "permissions",
  initialState: { list: [], status: "idle" },
  reducers: {},
  extraReducers: (b) => {
    b.addCase(fetchPermissions.fulfilled, (state, action) => {
      state.list = action.payload;
      state.status = "succeeded";
    });
  }
});

export default permsSlice.reducer;

import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../services/api";

export const fetchRoles = createAsyncThunk("roles/fetch", async () => {
  const res = await api.get("/roles");
  return res.data;
});

const rolesSlice = createSlice({
  name: "roles",
  initialState: { list: [], status: "idle" },
  reducers: {},
  extraReducers: (b) => {
    b.addCase(fetchRoles.fulfilled, (state, action) => {
      state.list = action.payload;
      state.status = "succeeded";
    });
  }
});

export default rolesSlice.reducer;

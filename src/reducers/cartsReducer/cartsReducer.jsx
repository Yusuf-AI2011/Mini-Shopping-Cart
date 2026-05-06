import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

const initialState = {
  data: [],
  load: false,
  error: null,
};

export const fetchCarts = createAsyncThunk("carts/fetchCarts", async () => {
  const request = await axios.get("http://localhost:3000/carts");
  return request?.data;
});

const cartsSlice = createSlice({
  name: "carts",

  initialState,
  reducers: {},

  extraReducers: (builder) => {
    builder.addCase(fetchCarts.pending, (state) => {
      state.load = true;
      state.error = null;
    });
    builder.addCase(fetchCarts.fulfilled, (state, action) => {
      state.load = false;
      state.error = null;
      state.data = action.payload;
    });
    builder.addCase(fetchCarts.rejected, (state) => {
      state.load = false;
      state.error = "Something went wrong!";
    });
  },
});

export default cartsSlice.reducer;

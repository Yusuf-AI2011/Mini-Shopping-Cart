import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

const initialState = {
  data: [],
  load: false,
  error: null,
  putLoad: false,
  putError: null,
};

export const fetchProducts = createAsyncThunk(
  "products/fetchProducts",
  async () => {
    const request = await axios.get("http://localhost:3000/products");
    return request?.data;
  },
);

export const putProducts = createAsyncThunk(
  "put/putProducts",
  async (productsData) => {
    console.log(productsData);

    return axios.put(
      `http://localhost:3000/products/${productsData.id}`,
      productsData,
    );
  },
);

const productsSlice = createSlice({
  name: "products",

  initialState,
  reducers: {},

  extraReducers: (builder) => {
    builder.addCase(fetchProducts.pending, (state) => {
      state.load = true;
      state.error = null;
    });
    builder.addCase(fetchProducts.fulfilled, (state, action) => {
      state.load = false;
      state.error = null;
      state.data = action.payload;
    });
    builder.addCase(fetchProducts.rejected, (state) => {
      state.load = false;
      state.error = "Something went wrong!";
    });

    // put
  },
});

export default productsSlice.reducer;

import { configureStore } from "@reduxjs/toolkit";
import productsSlice from "../reducers/productsReducer/productsReducer";
import cartsSlice from "../reducers/cartsReducer/cartsReducer";

export const store = configureStore({
  reducer: {
    products: productsSlice,
    carts: cartsSlice,
  },
});

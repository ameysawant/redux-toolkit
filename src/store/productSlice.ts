import { createSlice } from "@reduxjs/toolkit";
import type { AppDispatch, RootState } from "./store";

type Product = {
  id: number;
  title: string;
  description: string;
  category: string;
  price: number;
  rating: number;
  images: string;
};

type ProductState = {
  items: Product[];
  status: "idle" | "pending" | "fulfilled" | "rejected";
  error: null | string;
};

const initialState: ProductState = {
  items: [],
  status: "idle",
  error: null,
};

export const productSlice = createSlice({
  name: "products",
  initialState,
  reducers: {
    fetchMyProductsPending: (state) => {
      state.status = "pending";
      state.error = null;
    },
    fetchMyProductsFullfilled: (state, action) => {
      console.log(action);
      state.status = "fulfilled";
      state.items = action.payload;
    },
    fetchMyProductsRejected: (state, action) => {
      console.log(action);
      state.status = "rejected";
      state.error = action.payload;
    },
  },
});

export const fetchMyProducts = () => {
  return async (dispatch: AppDispatch) => {
    dispatch(fetchMyProductsPending());
    try {
      const response = await fetch("https://dummyjson.com/products?limit=20");

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || `My Api Error ${response.status}`);
      }

      const data = await response.json();
      dispatch(fetchMyProductsFullfilled(data.products));
    } catch (error) {
      const message = error instanceof Error ? error.message : "Network Error";
      dispatch(fetchMyProductsRejected(message));
    }
  };
};

export const {
  fetchMyProductsPending,
  fetchMyProductsFullfilled,
  fetchMyProductsRejected,
} = productSlice.actions;

export default productSlice.reducer;

export const myStatus = (state: RootState) => state.productReducer.status;
export const myItems = (state: RootState) => state.productReducer.items;
export const myError = (state: RootState) => state.productReducer.error;

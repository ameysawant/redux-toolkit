import { configureStore } from "@reduxjs/toolkit";
import themeSlice from "./themeSlice";
import productSlice from "./productSlice";

export const store = configureStore({
  reducer: {
    themeReducer: themeSlice,
    productReducer: productSlice,
  },
});

// Infer the `RootState`, `AppDispatch`, and `AppStore` types from the store itself
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export type AppStore = typeof store;

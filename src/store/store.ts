import { configureStore } from "@reduxjs/toolkit";
import themeSlice from "./ThemeSlice";

export const store = configureStore({
  reducer: {
    theme: themeSlice,
  },
});

// Infer the `RootState`, `AppDispatch`, and `AppStore` types from the store itself
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export type AppStore = typeof store;

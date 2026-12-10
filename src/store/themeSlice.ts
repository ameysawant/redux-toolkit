import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { RootState } from "../store/store";

export interface ThemeState {
  mode: string;
}

const getThemeFromLocalStorage = () => {
  const saved = localStorage.getItem("mytheme");
  return saved === "dark" ? "dark" : "light";
};

const initialState: ThemeState = {
  mode: getThemeFromLocalStorage(),
};

document.documentElement.setAttribute("data-theme", initialState.mode);

export const themeSlice = createSlice({
  name: "theme",
  initialState,
  reducers: {
    toggleTheme: (state) => {
      state.mode = state.mode === "light" ? "dark" : "light";
      localStorage.setItem("mytheme", state.mode);
      document.documentElement.setAttribute("data-theme", state.mode);
    },
  },
});

export const { toggleTheme } = themeSlice.actions;

//export const selectCount = (state: RootState) => state.counter.value;

export default themeSlice.reducer;

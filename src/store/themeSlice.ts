import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
// import type { RootState } from "../../app/store";

export interface ThemeState {
  theme: string;
}

const getThemeFromLocalStorage = () => {
  const saved = localStorage.getItem("mytheme");
  return saved === "dark" ? "dark" : "light";
};

const initialState: ThemeState = {
  theme: getThemeFromLocalStorage(),
};

document.documentElement.setAttribute("data-theme", initialState.theme);

export const themeSlice = createSlice({
  name: "theme12",
  initialState,
  reducers: {
    toggleTheme: (state) => {
      //   console.log(state.theme);
      //   console.log(action);
      state.theme = state.theme === "light" ? "dark" : "light";
      localStorage.setItem("mytheme", state.theme);
      document.documentElement.setAttribute("data-theme", state.theme);
    },
  },
});

export const { toggleTheme } = themeSlice.actions;

// Other code such as selectors can use the imported `RootState` type
// export const selectCount = (state: RootState) => state.theme.value;

export default themeSlice.reducer;

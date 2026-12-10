/*
WHAT IS REDUX ?
REDUX is a state management library
- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - 

WHAT IS REDUX TOOLKIT ?
Redux Toolkit ek state management library hai. Iska kaam hai — global state ko ek central store mein rakhna, taaki koi bhi component directly usse access kar sake — bina props pass kiye. 
Pehle Redux use karna bahut mushkil tha — bahut saara boilerplate likhna padta tha. Redux Toolkit ne woh sab simple kar diya. Ab aapko sirf 3 cheezein samajhni hain: Store, Slice, aur Dispatch.

- configureStore
- createSlice
- createAsyncThunk
- rejectWithValue
- built in immer (write mutable code)

// Purana Redux (Bina Immer)
state.mode = "dark";

// Nayi copy banani padegi — har baar
return {
  ...state,
  mode: "dark",
};

// Immer ke saath direct state ko mutate kar sakte hai
state.mode = "dark";
state.todos[0].text = "new text";

REACT-REDUX CONNECTION -
- useDispatch
- useSelector
- state
- action
- reducer
- store
- provider

- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - 

TYPES -
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export type AppStore = typeof store;

RootState - RootState line ka matlab hai — store ke state ka type. TypeScript khud calculate kar leta hai — aapko manually kuch likhna nahi padta.

AppDispatch — yeh dispatch function ka type hai. Matlab kaunsa action dispatch kar sakte ho, uski jankari TypeScript ko mil jaati hai.

AppStore - Store object ka type

./hooks.ts
import { useDispatch, useSelector } from 'react-redux'
import type { AppDispatch, RootState } from './store'

// Use throughout your app instead of plain `useDispatch` and `useSelector`
export const useAppDispatch = useDispatch.withTypes<AppDispatch>()
export const useAppSelector = useSelector.withTypes<RootState>()
*/

import { useEffect, useState } from "react";
import Footer from "./Footer";
import Header from "./Header";

const getThemeFromLocalStorage = () => {
  const saved = localStorage.getItem("mytheme");
  return saved === "dark" ? "dark" : "light";
};

const App = () => {
  const [theme, setTheme] = useState(getThemeFromLocalStorage);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]); //dark

  const toggleTheme = () => {
    const value = theme === "light" ? "dark" : "light";
    setTheme(value);
    localStorage.setItem("mytheme", value);
    document.documentElement.setAttribute("data-theme", value);
  };

  return (
    <>
      <Header theme={theme} toggleTheme={toggleTheme} />
      <Footer theme={theme} toggleTheme={toggleTheme} />
    </>
  );
};
export default App;

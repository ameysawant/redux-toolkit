/*
WHAT IS REDUX ?
REDUX is a state management library
- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - 

WHAT IS REDUX TOOLKIT ?
Redux Toolkit ek library hai jo Redux ko easy banati hai. Pehle Redux use karna bahut mushkil tha — bahut saara boilerplate likhna padta tha. Redux Toolkit ne woh sab simple kar diya. Ab aapko sirf 3 cheezein samajhni hain: Store, Slice, aur Dispatch.
- configureStore
- createSlice
- createAsyncThunk
- rejectWithValue
- built in immer (write mutable code)

// Redux ka rule hai: state ko directly change nahi karna. Har baar nayi copy banani hai.

// Purana Redux (Bina Immer) — Mushkil Tarika
// State ko directly change nahi kar sakte
state.mode = "dark";  // GALAT — Redux nahi chalega

// Nayi copy banani padegi — har baar
return {
  ...state,
  mode: "dark",
};

// Immer ke saath
// Yeh "mutable code" hai — aap state ko mutate kar rahe ho (badal rahe ho). Lekin Immer andar se nayi copy bana deta hai, toh Redux ko lagta hai ki state immutable hai. Dono ka best.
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

RootState - RootState line ka matlab hai — store ke state ka type. TypeScript khud calculate kar leta hai — aapko manually kuch likhna nahi padta.

AppDispatch — yeh dispatch function ka type hai. Matlab kaunsa action dispatch kar sakte ho, uski jankari TypeScript ko mil jaati hai.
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

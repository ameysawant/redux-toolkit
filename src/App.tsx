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

REACT-REDUX CONNECTION -
- provider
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

const App = () => {
  return <div>App</div>;
};
export default App;

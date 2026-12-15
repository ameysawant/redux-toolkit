import { useAppDispatch, useAppSelector } from "./store/hooks";
import { toggleTheme } from "./store/themeSlice";

const Header = () => {
  const dispatch = useAppDispatch();
  const mode = useAppSelector((state) => state.themeReducer.theme);
  console.log(mode);
  return (
    <>
      <h2>Header</h2>
      <button onClick={() => dispatch(toggleTheme())}>
        header {mode === "dark" ? "dark" : "light"}
      </button>
    </>
  );
};
export default Header;

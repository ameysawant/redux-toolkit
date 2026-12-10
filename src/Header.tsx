import { useAppDispatch, useAppSelector } from "./store/hooks";
import { toggleTheme } from "./store/ThemeSlice";

const Header = () => {
  const dispatch = useAppDispatch();
  const theme = useAppSelector((state) => state.theme.mode);
  return (
    <>
      <h2>Header</h2>
      <button onClick={() => dispatch(toggleTheme())}>
        header {theme === "dark" ? "dark" : "light"}
      </button>
    </>
  );
};
export default Header;

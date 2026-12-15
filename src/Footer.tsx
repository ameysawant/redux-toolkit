import { useAppDispatch, useAppSelector } from "./store/hooks";
import { toggleTheme } from "./store/themeSlice";

const Footer = () => {
  const dispatch = useAppDispatch();
  const mode = useAppSelector((state) => state.themeReducer.theme);
  return (
    <>
      <h2>Footer</h2>
      <button onClick={() => dispatch(toggleTheme())}>
        footer {mode === "dark" ? "dark" : "light"}
      </button>
    </>
  );
};
export default Footer;

type HeaderProps = {
  theme: string;
  toggleTheme: () => void;
};

const Header = ({ theme, toggleTheme }: HeaderProps) => {
  return (
    <>
      <h2>Header</h2>
      <button onClick={toggleTheme}>
        header {theme === "dark" ? "dark" : "light"}
      </button>
    </>
  );
};
export default Header;

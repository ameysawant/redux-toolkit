import { useEffect, useState } from "react";

const getThemeFromLocalStorage = () => {
  const saved = localStorage.getItem("mytheme");
  return saved === "dark" ? "dark" : "light";
};

const Header = () => {
  const [theme, setTheme] = useState(getThemeFromLocalStorage);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, []);

  const toggleTheme = () => {
    const value = theme === "light" ? "dark" : "light";
    setTheme(value);
    localStorage.setItem("mytheme", value);
    document.documentElement.setAttribute("data-theme", value);
  };

  console.log(theme);
  return <button onClick={toggleTheme}>header toggle theme</button>;
};
export default Header;

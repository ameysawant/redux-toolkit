type FooterProps = {
  theme: string;
  toggleTheme: () => void;
};

const Footer = ({ theme, toggleTheme }: FooterProps) => {
  return (
    <>
      <h2>Footer</h2>
      <button onClick={toggleTheme}>
        footer {theme === "dark" ? "dark" : "light"}
      </button>
    </>
  );
};
export default Footer;

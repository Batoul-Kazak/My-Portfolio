import { FaMoon, FaSun } from "react-icons/fa6";
import { useTheme } from "../../hooks/useTheme";

const ThemeSwitcher = () => {
  const { theme, toggleTheme } = useTheme() as {
    theme: string;
    toggleTheme: () => void;
  };

  return (
    <button onClick={toggleTheme} className="text-xl">
      {theme === "dark" ? <FaSun /> : <FaMoon />}
    </button>
  );
};

export default ThemeSwitcher;

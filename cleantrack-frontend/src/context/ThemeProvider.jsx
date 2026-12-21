import { useLayoutEffect, useState } from "react";
import ThemeContext from "./ThemeContext";

const THEME_STORAGE_KEY = "cleantrack_theme";

function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() =>
    localStorage.getItem(THEME_STORAGE_KEY) === "forest" ? "forest" : "sunlit",
  );

  useLayoutEffect(() => {
    document.documentElement.dataset.ecoTheme = theme;
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((currentTheme) =>
      currentTheme === "sunlit" ? "forest" : "sunlit",
    );
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export default ThemeProvider;

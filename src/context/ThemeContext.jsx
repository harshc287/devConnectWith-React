import React, { createContext, useContext, useEffect } from "react";
import useLocalStorage from "../hooks/useLocalStorage";

const ThemeContext = createContext();

export const useTheme = () => useContext(ThemeContext);

export const ThemeProvider = ({ children }) => {
  const [isDarkMode, setIsDarkMode] = useLocalStorage("devconnect-theme", false);

  useEffect(() => {
    const root = document.documentElement;
    console.log("Dark mode:", isDarkMode);
    // Only toggle when needed
    if (isDarkMode && !root.classList.contains("dark")) {
      root.classList.add("dark");
    } else if (!isDarkMode && root.classList.contains("dark")) {
      root.classList.remove("dark");
    }
  }, [isDarkMode]);

  const toggleTheme = () => setIsDarkMode((p) => !p);

  const value = {
    isDarkMode,
    toggleTheme,
    theme: isDarkMode ? "dark" : "light",
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
};

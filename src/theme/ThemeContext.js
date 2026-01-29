import { createContext, useEffect, useState } from "react";
import { Appearance } from "react-native";
import { colors } from "./colors";

export const ThemeContext = createContext({
  theme: null,
  toggleTheme: () => {},
});

export const ThemeProvider = ({ children }) => {
  const systemScheme = Appearance.getColorScheme(); // 'light' | 'dark'
  const [mode, setMode] = useState(systemScheme || "light");
  const [manualOverride, setManualOverride] = useState(false);

  useEffect(() => {
    const sub = Appearance.addChangeListener(({ colorScheme }) => {
      if (!manualOverride) {
        setMode(colorScheme || "light");
      }
    });

    return () => sub.remove();
  }, [manualOverride]);

  // 👇 MANUAL TOGGLE (USED BY HEADER)
  const toggleTheme = () => {
    setManualOverride(true);
    setMode((prev) => (prev === "light" ? "dark" : "light"));
  };

  const theme = {
    ...colors[mode],
    brand: colors.brand,
    mode,
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

import React, { createContext, useContext, useMemo, useState } from "react";
import { DarkTheme, DefaultTheme, type Theme } from "@react-navigation/native";
import { Appearance } from "react-native";

import { tokens } from "./tokens";

export type ThemeTokens = typeof tokens;

export type AppTheme = ThemeTokens & {
  mode: "light" | "dark";
  navigationTheme: Theme;
};

const ThemeContext = createContext<AppTheme | undefined>(undefined);

export function ThemeProvider({
  children,
}: {
  children: React.ReactNode;
}): React.JSX.Element {
  const colorScheme = Appearance.getColorScheme();

  const [mode] = useState<"light" | "dark">(
    colorScheme === "dark" ? "dark" : "light",
  );

  const value = useMemo<AppTheme>(() => {
    const navigationTheme = mode === "dark" ? DarkTheme : DefaultTheme;

    return {
      ...tokens,
      mode,
      navigationTheme,
    };
  }, [mode]);

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}

export function useThemeContext(): AppTheme {
  const ctx = useContext(ThemeContext);

  if (!ctx) {
    throw new Error("ThemeContext not available");
  }

  return ctx;
}

import React, { createContext, useContext, useMemo } from "react";

const defaultTheme = {
  colors: {
    primary: "#08f300",
    secondary: "#f3f300",
    text: "#111111",
    textOnPrimary: "#fff",
    textOnSecondary: "#000",
    border: "#cccccc",
    background: "#ffffff",
  },
  radii: {
    sm: "5px",
  },
  spacing: {
    xs: "4px",
    sm: "8px",
    md: "10px",
    lg: "20px",
  },
  font: {
    family: "system-ui, -apple-system, Segoe UI, Roboto, Ubuntu, Cantarell, Noto Sans, Helvetica Neue, Arial, sans-serif",
    size: {
      base: "16px",
    },
  },
  buttonVariants: {
    primary: {
      background: "#08f300",
      color: "#ffffff",
      border: "none",
    },
    secondary: {
      background: "#f3f300",
      color: "#000000",
      border: "none",
    },
    outlined: {
      background: "transparent",
      color: "#08f300",
      border: "2px solid #08f300",
    },
    text: {
      background: "transparent",
      color: "#08f300",
      border: "none",
    },
  },
};

const ThemeContext = createContext(defaultTheme);

function ThemeProvider({ theme, children }) {
  const value = useMemo(() => {
    if (!theme) return defaultTheme;
    const merge = (a, b) => {
      const out = { ...a };
      for (const k of Object.keys(b || {})) {
        const av = a?.[k];
        const bv = b[k];
        out[k] = typeof av === "object" && av !== null && typeof bv === "object" && bv !== null
          ? merge(av, bv)
          : bv;
      }
      return out;
    };
    return merge(defaultTheme, theme);
  }, [theme]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

function useTheme() {
  return useContext(ThemeContext);
}

export { ThemeProvider, useTheme, defaultTheme };


import React, { useState } from "react";
import { useTheme, ThemeProvider, defaultTheme } from "./theme";

export function Button({ onClick, children, variant = "primary" }) {
  const theme = useTheme();
  const styles = theme.buttonVariants[variant] || theme.buttonVariants.primary;
  // const isSecondary = variant === "secondary";
  // const background = isSecondary
  //   ? (theme.colors.secondary ?? theme.colors.primary)
  //   : theme.colors.primary;
  // const color = isSecondary
  //   ? (theme.colors.textOnSecondary ?? theme.colors.text)
  //   : theme.colors.textOnPrimary;

  return (
    <button
      style={{
        padding: `${theme.spacing.sm} ${theme.spacing.lg}`,
        borderRadius: theme.radii.sm,
        cursor: "pointer",
        marginBottom: theme.spacing.sm,
        ...styles,
      }}
      onClick={onClick}
    >
      {children}
    </button>
  );
}

export function Form({ title, onSubmit }) {
  const [value, setValue] = useState("");
  const theme = useTheme();

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit(value);
        setValue("");
      }}
      style={{
        display: "flex",
        flexDirection: "column",
        gap: theme.spacing.sm,
      }}
    >
      <h3 style={{ margin: 0, color: theme.colors.text }}>{title}</h3>
      <input
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Enter something"
        style={{
          padding: theme.spacing.sm,
          borderRadius: theme.radii.sm,
          border: `1px solid ${theme.colors.border}`,
        }}
      />
      <button
        type="submit"
        style={{
          padding: theme.spacing.sm,
          borderRadius: theme.radii.sm,
          background: theme.colors.primary,
          color: theme.colors.textOnPrimary,
          border: "none",
          cursor: "pointer",
        }}
      >
        Submit
      </button>
    </form>
  );
}

export { ThemeProvider, defaultTheme };

"use client";

// import { useTheme } from "next-themes@0.4.6";
// import { Toaster as Sonner, ToasterProps } from "sonner@2.0.3";

import * as React from "react";

// Simple theme hook replacement
const useTheme = () => {
  const [theme, setTheme] = React.useState("system");
  return { theme, setTheme };
};

interface ToasterProps extends React.HTMLAttributes<HTMLDivElement> {
  theme?: "light" | "dark" | "system";
  position?: "top-left" | "top-right" | "bottom-left" | "bottom-right" | "top-center" | "bottom-center";
}

const Toaster = ({ theme: themeProp, className, style, ...props }: ToasterProps) => {
  const { theme = "system" } = useTheme();
  const resolvedTheme = themeProp || theme;

  return (
    <div
      className={`toaster group fixed z-50 ${className || ""}`}
      style={{
        "--normal-bg": "var(--popover)",
        "--normal-text": "var(--popover-foreground)",
        "--normal-border": "var(--border)",
        ...style,
      } as React.CSSProperties}
      data-theme={resolvedTheme}
      {...props}
    />
  );
};

export { Toaster };

import React from "react";
import { MantineProvider } from "@mantine/core";
import { theme } from "./theme";

interface CraThemeProviderProps {
  children: React.ReactNode;
}

export function CraThemeProvider({ children }: CraThemeProviderProps) {
  return (
    <MantineProvider theme={theme}>
      {children}
    </MantineProvider>
  );
}

import React from "react";
import { Center } from "@mantine/core";

export interface PanelButtonsProps {
  children: React.ReactNode;
}

export const PanelButtons = ({ children }: PanelButtonsProps) => {
  return (
    <Center
      style={{
        width: 48,
        gap: 8,
        position: "absolute",
        bottom: "10px",
        left: "10px",
        flexDirection: "column-reverse",
        zIndex: 1000,
      }}
    >
      {children}
    </Center>
  );
};

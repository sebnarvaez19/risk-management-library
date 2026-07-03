import React from "react";
import { Flex } from "@mantine/core";

export interface CraPanelFooterProps {
  children: React.ReactNode;
  justify?: "flex-start" | "flex-end" | "space-between" | "center";
}

export const CraPanelFooter = ({ children, justify = "flex-end" }: CraPanelFooterProps) => {
  return (
    <Flex
      w="100%"
      mt={20}
      align="center"
      justify={justify}
      gap="sm"
      style={{
        flex: "0 0 auto",
      }}
    >
      {children}
    </Flex>
  );
};

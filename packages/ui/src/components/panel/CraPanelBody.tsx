import React from "react";
import { Flex } from "@mantine/core";

export interface CraPanelBodyProps {
  children: React.ReactNode;
  scrollable?: boolean;
}

export const CraPanelBody = ({ children, scrollable = true }: CraPanelBodyProps) => {
  return (
    <Flex
      direction="column"
      w="100%"
      style={{
        flex: "1 1 auto",
        minHeight: 0,
        overflowY: scrollable ? "auto" : "hidden",
        overflowX: "hidden",
      }}
    >
      {children}
    </Flex>
  );
};

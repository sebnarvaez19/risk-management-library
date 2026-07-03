import React from "react";
import { Box, Flex, Text } from "@mantine/core";

export interface CraCardBodyProps {
  children: React.ReactNode;
  lineClamp?: number;
  scrollable?: boolean;
  mih?: number | string;
  h?: number | string;
}

export const CraCardBody = ({
  children,
  lineClamp,
  scrollable = false,
  mih,
  h,
}: CraCardBodyProps) => {
  return (
    <Flex
      direction="column"
      w="100%"
      mih={mih}
      h={h}
      style={{
        overflowY: scrollable ? "auto" : undefined,
        flexGrow: 1,
      }}
    >
      <Box>
        {typeof children === "string" ? (
          <Text
            lineClamp={lineClamp}
            style={{
              fontFamily: "Lato, sans-serif",
              fontSize: "14px",
              lineHeight: 1.4,
            }}
          >
            {children}
          </Text>
        ) : (
          children
        )}
      </Box>
    </Flex>
  );
};

import React from "react";
import { Flex, Text, Title } from "@mantine/core";

export interface CraCardHeaderProps {
  title: string;
  subtitle?: string;
  rightSection?: React.ReactNode;
}

export const CraCardHeader = ({ title, subtitle, rightSection }: CraCardHeaderProps) => {
  return (
    <Flex align="center" justify="space-between" gap="sm" mb="xs">
      <Flex direction="column" style={{ flex: "1 1 auto", minWidth: 0 }}>
        <Title
          order={6}
          style={{
            fontSize: "16px",
            fontWeight: 700,
            fontFamily: "Lato, sans-serif",
            margin: 0,
            whiteSpace: "nowrap",
            overflow: "hidden",
            textOverflow: "ellipsis",
          }}
        >
          {title}
        </Title>
        {subtitle && (
          <Text
            size="xs"
            c="dimmed"
            style={{
              fontFamily: "Lato, sans-serif",
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
            }}
          >
            {subtitle}
          </Text>
        )}
      </Flex>
      {rightSection && (
        <Flex style={{ flex: "0 0 auto" }} align="center">
          {rightSection}
        </Flex>
      )}
    </Flex>
  );
};

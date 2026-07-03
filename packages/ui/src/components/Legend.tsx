import React from "react";
import { Card, Stack, Title, Flex, Text, Box } from "@mantine/core";

export interface LegendProps {
  title?: string;
  children?: React.ReactNode;
  position?: "absolute" | "relative" | "static" | "fixed";
  bottom?: string | number;
  right?: string | number;
  left?: string | number;
  top?: string | number;
  zIndex?: number;
}

export const Legend = ({
  title = "Leyenda",
  children,
  position = "absolute",
  bottom = "10px",
  right = "10px",
  left,
  top,
  zIndex = 999,
}: LegendProps) => {
  return (
    <Card
      radius="md"
      shadow="md"
      onClick={(e) => e.stopPropagation()}
      style={{
        position,
        pointerEvents: "auto",
        bottom: position === "absolute" ? bottom : undefined,
        right: position === "absolute" ? right : undefined,
        left: position === "absolute" ? left : undefined,
        top: position === "absolute" ? top : undefined,
        zIndex,
      }}
    >
      <Stack gap="6px">
        <Title
          order={6}
          style={{
            fontSize: "14px",
            fontWeight: 700,
            fontFamily: "Lato, sans-serif",
            textAlign: "left",
            margin: 0,
          }}
        >
          {title}
        </Title>
        {children}
      </Stack>
    </Card>
  );
};

export interface LegendItemProps {
  label: string;
  color: string;
  icon?: React.ReactNode;
}

export const LegendItem = ({ label, color, icon }: LegendItemProps) => {
  return (
    <Flex w="100%" direction="row" align="center" justify="space-between" gap="12px">
      <Text
        style={{
          fontFamily: "Lato, sans-serif",
          fontSize: "13px",
          fontWeight: 500,
          textAlign: "left",
          flex: "1 1 auto",
          margin: 0,
        }}
      >
        {label}
      </Text>
      {icon ? (
        <Box
          style={{
            width: "24px",
            height: "24px",
            flex: "0 0 24px",
            borderRadius: "999px",
            backgroundColor: color,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            marginLeft: "10px",
          }}
        >
          {icon}
        </Box>
      ) : (
        <Box
          style={{
            width: "20px",
            height: "20px",
            flex: "0 0 20px",
            borderRadius: "999px",
            border: "1px solid rgba(0, 0, 0, 0.18)",
            backgroundColor: color,
            marginLeft: "10px",
          }}
        />
      )}
    </Flex>
  );
};

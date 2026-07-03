import React from "react";
import { Card, Flex, useMantineTheme } from "@mantine/core";
import { useMediaQuery } from "@mantine/hooks";

export interface CraPanelProps {
  opened: boolean;
  onClose: () => void;
  size?: "sm" | "md" | "xl";
  children: React.ReactNode;
  zIndex?: number;
  w?: string | number;
  h?: string | number;
  miw?: string | number;
  mih?: string | number;
  className?: string;
  style?: React.CSSProperties;
}

export const CraPanel = ({
  opened,
  onClose,
  size = "md",
  children,
  zIndex = 10000,
  w,
  h,
  miw,
  mih,
  className,
  style,
}: CraPanelProps) => {
  const theme = useMantineTheme();
  const isMobile = useMediaQuery(`(max-width: ${theme.breakpoints.sm})`);

  if (!opened) {
    return null;
  }

  // Default sizes matrix
  let defaultWidth: string | number = "60dvw";
  let defaultHeight: string | number = "82dvh";

  if (size === "xl") {
    defaultWidth = isMobile ? "96dvw" : "80dvw";
    defaultHeight = isMobile ? "96dvh" : "82dvh";
  } else if (size === "md") {
    defaultWidth = isMobile ? "96dvw" : "60dvw";
    defaultHeight = isMobile ? "96dvh" : "82dvh"; // Same height as xl
  } else if (size === "sm") {
    defaultWidth = isMobile ? "90dvw" : 300;
    defaultHeight = 400;
  }

  const finalWidth = w ?? defaultWidth;
  const finalHeight = h ?? defaultHeight;

  return (
    <Flex
      onClick={onClose}
      style={{
        position: "absolute",
        alignContent: "center",
        alignItems: "center",
        justifyContent: "center",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100dvh",
        zIndex,
        backgroundColor: "#00000080",
      }}
    >
      <Card
        className={className}
        radius="md"
        shadow="md"
        w={finalWidth}
        h={finalHeight}
        miw={miw ?? (size === "sm" ? 300 : undefined)}
        mih={mih ?? (size === "sm" ? 400 : undefined)}
        onClick={(e) => e.stopPropagation()}
        style={{
          display: "flex",
          flexDirection: "column",
          ...style,
        }}
      >
        {children}
      </Card>
    </Flex>
  );
};

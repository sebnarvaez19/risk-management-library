import React from "react";
import { Badge } from "@mantine/core";

export interface CraCardChipProps {
  label: string;
  color?: string;
  icon?: React.ReactNode;
  variant?: "filled" | "light" | "outline" | "transparent";
}

export const CraCardChip = ({
  label,
  color,
  icon,
  variant = "light",
}: CraCardChipProps) => {
  const isCustomColor = color && (color.startsWith("#") || color.startsWith("rgb") || color.startsWith("hsl"));

  return (
    <Badge
      variant={variant}
      color={isCustomColor ? undefined : color}
      leftSection={icon}
      style={{
        fontFamily: "Lato, sans-serif",
        textTransform: "none",
        backgroundColor: isCustomColor && variant !== "outline" && variant !== "transparent" ? color : undefined,
        borderColor: isCustomColor && variant === "outline" ? color : undefined,
        color: isCustomColor && (variant === "outline" || variant === "transparent") ? color : isCustomColor ? "white" : undefined,
      }}
    >
      {label}
    </Badge>
  );
};

import React from "react";
import { Card } from "@mantine/core";

export interface CraCardProps {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  position?: "absolute" | "relative" | "static" | "fixed";
  top?: string | number;
  right?: string | number;
  bottom?: string | number;
  left?: string | number;
  zIndex?: number;
  w?: string | number;
  h?: string | number;
  miw?: string | number;
  mih?: string | number;
  p?: string | number;
  onClick?: React.MouseEventHandler<HTMLDivElement>;
  shadow?: string;
  radius?: string | number;
  withBorder?: boolean;
}

export const CraCard = ({
  children,
  className,
  style,
  position = "static",
  top,
  right,
  bottom,
  left,
  zIndex,
  w,
  h,
  miw,
  mih,
  p = "md",
  onClick,
  shadow = "sm",
  radius = "md",
  withBorder = true,
}: CraCardProps) => {
  const isClickable = Boolean(onClick);

  return (
    <Card
      className={className}
      shadow={shadow}
      radius={radius}
      withBorder={withBorder}
      w={w}
      h={h}
      miw={miw}
      mih={mih}
      padding={p}
      onClick={onClick}
      style={{
        position,
        ...style,
        top: position === "absolute" || position === "fixed" ? top : undefined,
        right: position === "absolute" || position === "fixed" ? right : undefined,
        bottom: position === "absolute" || position === "fixed" ? bottom : undefined,
        left: position === "absolute" || position === "fixed" ? left : undefined,
        zIndex: position === "absolute" || position === "fixed" ? zIndex : undefined,
        cursor: isClickable ? "pointer" : undefined,
      }}
    >
      {children}
    </Card>
  );
};

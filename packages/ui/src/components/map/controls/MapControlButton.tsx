import React from "react";
import { ActionIcon, Tooltip } from "@mantine/core";

export interface MapControlButtonProps {
  icon?: React.ReactNode;
  children?: React.ReactNode;
  onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
  disabled?: boolean;
  active?: boolean;
  ariaLabel?: string;
  tooltipLabel?: string;
  size?: number | string;
  variant?: string;
}

export const MapControlButton = ({
  icon,
  children,
  onClick,
  disabled = false,
  active = false,
  ariaLabel,
  tooltipLabel,
  size = 36,
  variant = "default",
}: MapControlButtonProps) => {
  const button = (
    <ActionIcon
      size={size}
      variant={active ? "filled" : variant}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      bdrs={"xl"}
    >
      {icon || children}
    </ActionIcon>
  );

  if (tooltipLabel) {
    return (
      <Tooltip label={tooltipLabel} position="right" withArrow style={{ zIndex: 10000 }}>
        {button}
      </Tooltip>
    );
  }

  return button;
};

import React from "react";
import { ActionIcon, Tooltip } from "@mantine/core";

export interface PanelButtonProps {
  icon: React.ReactNode;
  tooltipText: string;
  onClick: () => void;
  active?: boolean;
  disabled?: boolean;
  size?: number | string;
}

export const PanelButton = ({
  icon,
  tooltipText,
  onClick,
  active = false,
  disabled = false,
  size = 48,
}: PanelButtonProps) => {
  return (
    <Tooltip label={tooltipText} position="right" withArrow style={{ zIndex: 10000 }}>
      <ActionIcon
        size={size}
        variant={active ? "filled" : "default"}
        onClick={onClick}
        disabled={disabled}
        aria-label={tooltipText}
        bdrs="xl"
      >
        {icon}
      </ActionIcon>
    </Tooltip>
  );
};

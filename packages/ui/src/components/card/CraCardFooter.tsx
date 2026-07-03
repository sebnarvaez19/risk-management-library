import React from "react";
import { Card } from "@mantine/core";

export interface CraCardFooterProps {
  children: React.ReactNode;
  withBorder?: boolean;
  p?: string | number;
}

export const CraCardFooter = ({
  children,
  withBorder = false,
  p = "10px",
}: CraCardFooterProps) => {
  return (
    <Card.Section
      style={{
        marginTop: "auto",
        padding: p,
        borderTop: withBorder ? "1px solid var(--mantine-color-default-border)" : undefined,
      }}
    >
      {children}
    </Card.Section>
  );
};

import { useState } from "react";
import { Card, Text } from "@mantine/core";
import { InfoOutlined } from "@mui/icons-material";
import { PanelButton } from "./PanelButton";

export interface InfoButtonProps {
  text: string;
  tooltipText?: string;
  cardWidth?: number | string;
}

export const InfoButton = ({
  text,
  tooltipText = "Información",
  cardWidth = 280,
}: InfoButtonProps) => {
  const [opened, setOpened] = useState(false);

  return (
    <div style={{ position: "relative", width: 48, height: 48 }}>
      <PanelButton
        icon={<InfoOutlined />}
        tooltipText={tooltipText}
        onClick={() => setOpened((o) => !o)}
        active={opened}
      />
      {opened && (
        <Card
          shadow="md"
          padding="sm"
          radius="md"
          withBorder
          style={{
            position: "absolute",
            left: "60px",
            bottom: "0px",
            width: cardWidth,
            zIndex: 10000,
          }}
        >
          <Text size="sm">
            {text}
          </Text>
        </Card>
      )}
    </div>
  );
};

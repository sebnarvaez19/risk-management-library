import { ActionIcon, Flex, Title } from "@mantine/core";
import { Close } from "@mui/icons-material";

export interface CraPanelHeaderProps {
  title: string;
  onClose: () => void;
  disabled?: boolean;
}

export const CraPanelHeader = ({ title, onClose, disabled = false }: CraPanelHeaderProps) => {
  return (
    <Flex direction="row" justify="space-between" align="center" mb={20} style={{ flex: "0 0 auto" }}>
      <Title
        order={5}
        ml={4}
        style={{
          fontFamily: "Lato, sans-serif",
          fontWeight: 700,
        }}
      >
        {title}
      </Title>
      <ActionIcon variant="default" radius="xl" onClick={onClose} disabled={disabled} aria-label="Cerrar">
        <Close />
      </ActionIcon>
    </Flex>
  );
};

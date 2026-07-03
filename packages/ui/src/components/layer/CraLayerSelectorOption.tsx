import { useState } from "react";
import { UnstyledButton, Radio, Group, Avatar, Text, Stack } from "@mantine/core";

export interface CraLayerSelectorOptionProps {
  value: string;
  checked: boolean;
  onChange: (value: string) => void;
  label: string;
  description?: string;
  avatarLetters: string;
  avatarColor?: string; // e.g. "blue", "teal", "yellow"
  color?: string; // Optional override border color
}

export const CraLayerSelectorOption = ({
  value,
  checked,
  onChange,
  label,
  description,
  avatarLetters,
  avatarColor = "blue",
  color,
}: CraLayerSelectorOptionProps) => {
  const [hovered, setHovered] = useState(false);

  return (
    <UnstyledButton
      onClick={() => onChange(value)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: "block",
        width: "100%",
        padding: "16px",
        borderRadius: "8px",
        border: "1px solid",
        borderColor: checked
          ? color || `var(--mantine-color-${avatarColor}-filled)`
          : "var(--mantine-color-default-border)",
        backgroundColor: checked
          ? hovered
            ? `var(--mantine-color-${avatarColor}-light-hover)`
            : `var(--mantine-color-${avatarColor}-light)`
          : hovered
            ? "var(--mantine-color-gray-0)"
            : "var(--mantine-color-body)",
        transition: "background-color 150ms ease, border-color 150ms ease",
        cursor: "pointer",
      }}
    >
      <Group gap="sm" wrap="nowrap" align="center">
        <Radio
          checked={checked}
          onChange={() => onChange(value)}
          value={value}
          color={avatarColor}
          tabIndex={-1}
          styles={{
            radio: { cursor: "pointer" },
          }}
        />

        <Avatar
          color={avatarColor}
          radius="md"
          size="md"
          styles={{
            root: {
              fontWeight: 700,
              fontSize: "14px",
            },
          }}
        >
          {avatarLetters}
        </Avatar>

        <Stack gap={2} style={{ flex: 1 }}>
          <Text size="sm" fw={600} style={{ fontFamily: "Lato, sans-serif" }}>
            {label}
          </Text>
          {description && (
            <Text size="xs" c="dimmed" style={{ fontFamily: "Lato, sans-serif" }}>
              {description}
            </Text>
          )}
        </Stack>
      </Group>
    </UnstyledButton>
  );
};

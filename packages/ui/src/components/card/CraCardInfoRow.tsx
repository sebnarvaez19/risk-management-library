import { Flex, Text } from "@mantine/core";

export interface CraCardInfoRowProps {
  label: string;
  value: string | number;
  boldValue?: boolean;
}

export const CraCardInfoRow = ({
  label,
  value,
  boldValue = true,
}: CraCardInfoRowProps) => {
  return (
    <Flex w="100%" direction="row" align="center" justify="space-between" gap="sm" py={2}>
      <Text
        size="sm"
        c="dimmed"
        style={{
          fontFamily: "Lato, sans-serif",
          fontSize: "13px",
          textAlign: "left",
        }}
      >
        {label}
      </Text>
      <Text
        size="sm"
        fw={boldValue ? 700 : 500}
        style={{
          fontFamily: "Lato, sans-serif",
          fontSize: "13px",
          textAlign: "right",
        }}
      >
        {value}
      </Text>
    </Flex>
  );
};

import React from "react";
import { Stack, Text, Flex } from "@mantine/core";

export interface CraDataCardListProps {
  children?: React.ReactNode;
  h?: string | number;
  maxHeight?: string | number;
  emptyMessage?: string;
  isEmpty?: boolean;
}

export const CraDataCardList = ({
  children,
  h,
  maxHeight,
  emptyMessage = "No hay datos disponibles.",
  isEmpty = false,
}: CraDataCardListProps) => {
  return (
    <Stack
      gap="xs"
      style={{
        overflowY: "auto",
        height: h,
        maxHeight: maxHeight,
        minHeight: 0,
        flex: "1 1 auto",
      }}
    >
      {isEmpty || React.Children.count(children) === 0 ? (
        <Flex w="100%" h="100%" align="center" justify="center" p="md">
          <Text c="var(--mantine-color-gray-7)" size="sm">
            {emptyMessage}
          </Text>
        </Flex>
      ) : (
        children
      )}
    </Stack>
  );
};

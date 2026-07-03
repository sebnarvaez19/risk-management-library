import { Stack } from "@mantine/core";

export interface CraLayerSelectorProps {
  children?: React.ReactNode;
}

export const CraLayerSelector = ({ children }: CraLayerSelectorProps) => {
  return (
    <Stack gap="sm">
      {children}
    </Stack>
  );
};

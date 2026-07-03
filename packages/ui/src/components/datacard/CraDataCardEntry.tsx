import React from "react";
import { AspectRatio, Card, Flex, Image, Stack, Text, useMantineTheme } from "@mantine/core";
import { useMediaQuery } from "@mantine/hooks";

export interface CraDataCardEntryProps {
  info: string;
  date?: string;
  image?: string | null;
  imageNotFoundMessage?: string;
  onClick?: React.MouseEventHandler<HTMLDivElement>;
  h?: number | string;
  lineClamp?: number;
}

export const CraDataCardEntry = ({
  info,
  date,
  image,
  imageNotFoundMessage = "Imagen no disponible.",
  onClick,
  h,
  lineClamp = 3,
}: CraDataCardEntryProps) => {
  const theme = useMantineTheme();
  const isMobile = useMediaQuery(`(max-width: ${theme.breakpoints.sm})`);

  // Thinner height defaults
  const defaultHeight = isMobile ? 80 : 90;
  const finalHeight = h ?? defaultHeight;

  // Under a 1:1 aspect ratio, the image dimension matches the Card outer height (minus borders)
  const imgSize = typeof finalHeight === "number" ? finalHeight - 2 : finalHeight;

  const isClickable = Boolean(onClick);

  return (
    <Card
      shadow="xs"
      radius="md"
      p={0}
      withBorder
      h={finalHeight}
      onClick={onClick}
      style={{
        flexDirection: "row",
        cursor: isClickable ? "pointer" : undefined,
        overflow: "hidden",
      }}
    >
      <AspectRatio ratio={1} h={imgSize} w={imgSize} style={{ flex: `0 0 ${imgSize}px` }}>
        {image ? (
          <Image src={image} h="100%" w="100%" fit="cover" />
        ) : (
          <Flex
            direction="column"
            h="100%"
            w="100%"
            align="center"
            justify="center"
            p="xs"
            bg="var(--mantine-color-gray-4)"
            c="var(--mantine-color-gray-7)"
            style={{
              textAlign: "center",
              fontSize: "10px",
              lineHeight: 1.2,
            }}
          >
            {imageNotFoundMessage}
          </Flex>
        )}
      </AspectRatio>

      <Stack gap={2} p="xs" style={{ flex: "1 1 auto", minWidth: 0, justifyContent: "space-between" }}>
        <Text
          size="sm"
          lineClamp={lineClamp}
          style={{
            fontFamily: "Lato, sans-serif",
            lineHeight: 1.3,
            color: "var(--mantine-color-text)",
          }}
        >
          {info}
        </Text>
        {date && (
          <Text
            size="xs"
            c="dimmed"
            style={{
              fontFamily: "Lato, sans-serif",
            }}
          >
            {date}
          </Text>
        )}
      </Stack>
    </Card>
  );
};

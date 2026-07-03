import React from "react";
import { Card, Image, Center, Text } from "@mantine/core";
import { ImageNotSupportedOutlined } from "@mui/icons-material";

export interface CraCardImageProps {
  src?: string | null;
  alt?: string;
  height?: number | string;
  imageNotFoundMessage?: string;
  fallback?: React.ReactNode;
}

export const CraCardImage = ({
  src,
  alt = "Card image",
  height = 160,
  imageNotFoundMessage = "Imagen no disponible",
  fallback,
}: CraCardImageProps) => {
  const hasImage = Boolean(src);

  return (
    <Card.Section>
      {hasImage ? (
        <Image
          src={src!}
          alt={alt}
          height={height}
          fallbackSrc={`https://placehold.co/600x400?text=${encodeURIComponent(imageNotFoundMessage)}`}
          style={{ objectFit: "cover" }}
        />
      ) : (
        fallback || (
          <Center
            style={{
              height,
              backgroundColor: "var(--mantine-color-gray-1)",
              color: "var(--mantine-color-gray-6)",
              flexDirection: "column",
              gap: 4,
            }}
          >
            <ImageNotSupportedOutlined style={{ fontSize: 32 }} />
            <Text size="xs" style={{ fontFamily: "Lato, sans-serif" }}>
              {imageNotFoundMessage}
            </Text>
          </Center>
        )
      )}
    </Card.Section>
  );
};

import React from "react";
import { ActionIcon, Flex, Image, Menu, Title, useMantineTheme } from "@mantine/core";
import { useMediaQuery } from "@mantine/hooks";
import { MoreVert } from "@mui/icons-material";

interface NavBarProps {
  title: string;
  logoSrc?: string;
  menuItems?: React.ReactNode;
}

export const NavBar = ({ title, logoSrc = "/logo.svg", menuItems }: NavBarProps) => {
  const theme = useMantineTheme();
  const isMobile = useMediaQuery(`(max-width: ${theme.breakpoints.sm})`);

  return (
    <Flex
      px={16}
      h={50}
      align="center"
      justify="space-between"
      w="100%"
      bg="var(--mantine-color-body)"
      style={{
        borderBottom: "1px solid var(--mantine-color-default-border)",
        boxSizing: "border-box",
      }}
    >
      <Flex gap={12} align="center">
        <Image h={28} w="auto" src={logoSrc} />
        <Title
          order={3}
          style={{
            fontSize: isMobile ? "15px" : "18px",
            fontWeight: 700,
            fontFamily: "Lato, sans-serif",
            margin: 0,
            whiteSpace: "nowrap",
            overflow: "hidden",
            textOverflow: "ellipsis",
          }}
        >
          {title}
        </Title>
      </Flex>
      <Menu>
        <Menu.Target>
          <ActionIcon variant="default" radius={"xl"}>
            <MoreVert />
          </ActionIcon>
        </Menu.Target>
        <Menu.Dropdown w={180} ta={"center"} style={{ zIndex: 11000 }}>
          {menuItems}
        </Menu.Dropdown>
      </Menu>
    </Flex>
  );
};

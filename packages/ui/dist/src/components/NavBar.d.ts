import { default as React } from 'react';
interface NavBarProps {
    title: string;
    logoSrc?: string;
    menuItems?: React.ReactNode;
}
export declare const NavBar: ({ title, logoSrc, menuItems }: NavBarProps) => React.JSX.Element;
export {};

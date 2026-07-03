import { default as React } from 'react';
export interface LegendProps {
    title?: string;
    children?: React.ReactNode;
    position?: "absolute" | "relative" | "static" | "fixed";
    bottom?: string | number;
    right?: string | number;
    left?: string | number;
    top?: string | number;
    zIndex?: number;
}
export declare const Legend: ({ title, children, position, bottom, right, left, top, zIndex, }: LegendProps) => React.JSX.Element;
export interface LegendItemProps {
    label: string;
    color: string;
    icon?: React.ReactNode;
}
export declare const LegendItem: ({ label, color, icon }: LegendItemProps) => React.JSX.Element;

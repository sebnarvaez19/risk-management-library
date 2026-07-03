import { default as React } from 'react';
export interface CraCardProps {
    children: React.ReactNode;
    className?: string;
    style?: React.CSSProperties;
    position?: "absolute" | "relative" | "static" | "fixed";
    top?: string | number;
    right?: string | number;
    bottom?: string | number;
    left?: string | number;
    zIndex?: number;
    w?: string | number;
    h?: string | number;
    miw?: string | number;
    mih?: string | number;
    p?: string | number;
    onClick?: React.MouseEventHandler<HTMLDivElement>;
    shadow?: string;
    radius?: string | number;
    withBorder?: boolean;
}
export declare const CraCard: ({ children, className, style, position, top, right, bottom, left, zIndex, w, h, miw, mih, p, onClick, shadow, radius, withBorder, }: CraCardProps) => React.JSX.Element;

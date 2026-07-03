import { default as React } from 'react';
export interface CraPanelProps {
    opened: boolean;
    onClose: () => void;
    size?: "sm" | "md" | "xl";
    children: React.ReactNode;
    zIndex?: number;
    w?: string | number;
    h?: string | number;
    miw?: string | number;
    mih?: string | number;
    className?: string;
    style?: React.CSSProperties;
}
export declare const CraPanel: ({ opened, onClose, size, children, zIndex, w, h, miw, mih, className, style, }: CraPanelProps) => React.JSX.Element | null;

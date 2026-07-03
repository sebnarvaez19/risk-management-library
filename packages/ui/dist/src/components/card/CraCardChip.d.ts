import { default as React } from 'react';
export interface CraCardChipProps {
    label: string;
    color?: string;
    icon?: React.ReactNode;
    variant?: "filled" | "light" | "outline" | "transparent";
}
export declare const CraCardChip: ({ label, color, icon, variant, }: CraCardChipProps) => React.JSX.Element;

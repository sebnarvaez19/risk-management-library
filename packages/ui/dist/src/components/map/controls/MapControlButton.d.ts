import { default as React } from 'react';
export interface MapControlButtonProps {
    icon?: React.ReactNode;
    children?: React.ReactNode;
    onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
    disabled?: boolean;
    active?: boolean;
    ariaLabel?: string;
    tooltipLabel?: string;
    size?: number | string;
    variant?: string;
}
export declare const MapControlButton: ({ icon, children, onClick, disabled, active, ariaLabel, tooltipLabel, size, variant, }: MapControlButtonProps) => React.JSX.Element;

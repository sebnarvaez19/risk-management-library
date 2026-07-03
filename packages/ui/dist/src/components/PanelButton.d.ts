import { default as React } from 'react';
export interface PanelButtonProps {
    icon: React.ReactNode;
    tooltipText: string;
    onClick: () => void;
    active?: boolean;
    disabled?: boolean;
    size?: number | string;
}
export declare const PanelButton: ({ icon, tooltipText, onClick, active, disabled, size, }: PanelButtonProps) => React.JSX.Element;

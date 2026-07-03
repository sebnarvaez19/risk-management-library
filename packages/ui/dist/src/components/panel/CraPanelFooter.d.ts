import { default as React } from 'react';
export interface CraPanelFooterProps {
    children: React.ReactNode;
    justify?: "flex-start" | "flex-end" | "space-between" | "center";
}
export declare const CraPanelFooter: ({ children, justify }: CraPanelFooterProps) => React.JSX.Element;

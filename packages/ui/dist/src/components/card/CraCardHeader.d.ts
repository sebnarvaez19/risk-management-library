import { default as React } from 'react';
export interface CraCardHeaderProps {
    title: string;
    subtitle?: string;
    rightSection?: React.ReactNode;
}
export declare const CraCardHeader: ({ title, subtitle, rightSection }: CraCardHeaderProps) => React.JSX.Element;

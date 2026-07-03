import { default as React } from 'react';
export interface CraCardBodyProps {
    children: React.ReactNode;
    lineClamp?: number;
    scrollable?: boolean;
    mih?: number | string;
    h?: number | string;
}
export declare const CraCardBody: ({ children, lineClamp, scrollable, mih, h, }: CraCardBodyProps) => React.JSX.Element;

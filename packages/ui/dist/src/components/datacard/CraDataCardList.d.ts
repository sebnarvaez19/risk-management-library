import { default as React } from 'react';
export interface CraDataCardListProps {
    children?: React.ReactNode;
    h?: string | number;
    maxHeight?: string | number;
    emptyMessage?: string;
    isEmpty?: boolean;
}
export declare const CraDataCardList: ({ children, h, maxHeight, emptyMessage, isEmpty, }: CraDataCardListProps) => React.JSX.Element;

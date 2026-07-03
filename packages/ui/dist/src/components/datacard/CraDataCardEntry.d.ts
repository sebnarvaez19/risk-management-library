import { default as React } from 'react';
export interface CraDataCardEntryProps {
    info: string;
    date?: string;
    image?: string | null;
    imageNotFoundMessage?: string;
    onClick?: React.MouseEventHandler<HTMLDivElement>;
    h?: number | string;
    lineClamp?: number;
}
export declare const CraDataCardEntry: ({ info, date, image, imageNotFoundMessage, onClick, h, lineClamp, }: CraDataCardEntryProps) => React.JSX.Element;

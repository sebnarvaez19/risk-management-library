import { default as React } from 'react';
export interface CraCardImageProps {
    src?: string | null;
    alt?: string;
    height?: number | string;
    imageNotFoundMessage?: string;
    fallback?: React.ReactNode;
}
export declare const CraCardImage: ({ src, alt, height, imageNotFoundMessage, fallback, }: CraCardImageProps) => React.JSX.Element;

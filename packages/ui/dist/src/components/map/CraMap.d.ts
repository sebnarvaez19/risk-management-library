import { default as React } from 'react';
interface CraMapProps {
    useMapStore?: any;
    defaultCenter?: [number, number];
    defaultZoom?: number;
    jawgAccessToken?: string;
    children?: React.ReactNode;
}
export declare const CraMap: ({ useMapStore, defaultCenter, defaultZoom, jawgAccessToken, children }: CraMapProps) => React.JSX.Element;
export {};

import { default as React } from 'react';
interface MapControlsProps {
    useMapStore?: any;
    defaultCenter?: [number, number];
    children?: React.ReactNode;
}
export declare const MapControls: ({ useMapStore, defaultCenter, children }: MapControlsProps) => React.JSX.Element;
export {};

export interface CraLocationInputMapProps {
    lat?: number;
    lng?: number;
    onChange?: (lat: number, lng: number) => void;
    mode?: "point" | "polygon";
    polygonCoords?: [number, number][];
    onPolygonChange?: (coords: [number, number][]) => void;
    useMapStore?: any;
    defaultZoom?: number;
    jawgAccessToken?: string;
    h?: string | number;
    w?: string | number;
}
export declare const CraLocationInputMap: ({ lat, lng, onChange, mode, polygonCoords, onPolygonChange, useMapStore, defaultZoom, jawgAccessToken, h, w, }: CraLocationInputMapProps) => import("react").JSX.Element;

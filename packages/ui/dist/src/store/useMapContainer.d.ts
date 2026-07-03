import { LatLngTuple } from 'leaflet';
export type BasemapType = "map" | "image";
export interface MapState {
    basemap: BasemapType;
    setBasemap: (type: BasemapType) => void;
    center: LatLngTuple | [null, null];
    setCenter: (latLng?: LatLngTuple) => void;
    isProgrammaticMove: boolean;
    setIsProgrammaticMove: (value: boolean) => void;
    shouldAnimate: boolean;
    setShouldAnimate: (value: boolean) => void;
}
export declare const createMapStore: (initialCenter?: LatLngTuple) => import('zustand').UseBoundStore<import('zustand').StoreApi<MapState>>;
export declare const useMapContainer: import('zustand').UseBoundStore<import('zustand').StoreApi<MapState>>;

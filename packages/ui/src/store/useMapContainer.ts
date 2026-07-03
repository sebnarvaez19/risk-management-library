import { type LatLngTuple } from "leaflet";
import { create } from "zustand";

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

export const createMapStore = (initialCenter: LatLngTuple = [10.6769886733, -74.9652266742]) => {
  return create<MapState>((set) => ({
    basemap: "map",
    setBasemap(type) {
      set({ basemap: type });
    },
    center: initialCenter,
    setCenter(latLng) {
      if (latLng) {
        set({ center: latLng });
      } else {
        set({ center: [null, null] });
      }
    },
    isProgrammaticMove: false,
    setIsProgrammaticMove(value) {
      set({ isProgrammaticMove: value });
    },
    shouldAnimate: false,
    setShouldAnimate(value) {
      set({ shouldAnimate: value });
    },
  }));
};

export const useMapContainer = createMapStore();

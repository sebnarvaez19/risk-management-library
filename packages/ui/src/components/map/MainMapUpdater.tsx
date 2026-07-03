import { useMap } from "react-leaflet";
import { useEffect } from "react";
import { useMapContainer as defaultUseMapContainer } from "../../store/useMapContainer";

interface MainMapUpdaterProps {
  useMapStore?: any;
}

export const MainMapUpdater = ({ useMapStore = defaultUseMapContainer }: MainMapUpdaterProps) => {
  const center = useMapStore((state: any) => state.center);
  const shouldAnimate = useMapStore((state: any) => state.shouldAnimate);
  const isProgrammaticMove = useMapStore((state: any) => state.isProgrammaticMove);
  const map = useMap();

  useEffect(() => {
    if (center[0] && center[1] && isProgrammaticMove) {
      if (shouldAnimate) {
        map.flyTo(center);
      } else {
        map.panTo(center, { animate: false });
      }
    }
  }, [center, map, shouldAnimate, isProgrammaticMove]);

  return null;
};

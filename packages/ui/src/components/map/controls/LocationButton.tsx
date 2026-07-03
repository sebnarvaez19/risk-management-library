import { ActionIcon, Tooltip } from "@mantine/core";
import { GpsFixed } from "@mui/icons-material";
import { useGeolocated } from "react-geolocated";
import { useMapContainer as defaultUseMapContainer } from "../../../store/useMapContainer";

interface LocationButtonProps {
  useMapStore?: any;
}

export const LocationButton = ({ useMapStore = defaultUseMapContainer }: LocationButtonProps) => {
  const { coords, isGeolocationAvailable, isGeolocationEnabled } = useGeolocated({
    positionOptions: { enableHighAccuracy: false },
    userDecisionTimeout: 5000,
  });
  const setCenter = useMapStore((state: any) => state.setCenter);
  const setIsProgrammaticMove = useMapStore((state: any) => state.setIsProgrammaticMove);
  const setShouldAnimate = useMapStore((state: any) => state.setShouldAnimate);

  function onClick() {
    if (coords) {
      setIsProgrammaticMove(true);
      setShouldAnimate(true);
      setCenter([coords.latitude, coords.longitude]);
      setTimeout(() => {
        setIsProgrammaticMove(false);
        setShouldAnimate(false);
      }, 1000);
    }
  }

  return (
    <Tooltip label="Mi ubicación" position="right" withArrow style={{ zIndex: 10000 }}>
      <ActionIcon
        size={36}
        variant="default"
        onClick={onClick}
        disabled={!(isGeolocationAvailable && isGeolocationEnabled)}
        aria-label="location-button"
        bdrs={"xl"}
      >
        <GpsFixed />
      </ActionIcon>
    </Tooltip>
  );
};

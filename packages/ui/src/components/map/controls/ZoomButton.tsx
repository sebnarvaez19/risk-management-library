import { ActionIcon, Tooltip } from "@mantine/core";
import { Add, Remove } from "@mui/icons-material";
import { useMap } from "react-leaflet";
import { useMapContainer as defaultUseMapContainer } from "../../../store/useMapContainer";

interface ZoomButtonProps {
  useMapStore?: any;
}

export const ZoomButton = ({ useMapStore = defaultUseMapContainer }: ZoomButtonProps) => {
  const map = useMap();
  const setIsProgrammaticMove = useMapStore((state: any) => state.setIsProgrammaticMove);

  function onClickZoomIn() {
    const zoom = map.getZoom();
    const newZoom = zoom === 18 ? zoom : zoom + 1;

    setIsProgrammaticMove(true);
    map.setZoom(newZoom);
    setTimeout(() => {
      setIsProgrammaticMove(false);
    }, 100);
  }

  function onClickZoomOut() {
    const zoom = map.getZoom();
    const newZoom = zoom === 10 ? zoom : zoom - 1;

    setIsProgrammaticMove(true);
    map.setZoom(newZoom);
    setTimeout(() => {
      setIsProgrammaticMove(false);
    }, 100);
  }

  return (
    <ActionIcon.Group orientation="vertical">
      <Tooltip label="Acercar" position="right" withArrow style={{ zIndex: 10000 }}>
        <ActionIcon
          size={36}
          variant="default"
          onClick={onClickZoomIn}
          aria-label="zoom-in-button"
          style={{ borderTopLeftRadius: "100%", borderTopRightRadius: "100%" }}
        >
          <Add />
        </ActionIcon>
      </Tooltip>
      <Tooltip label="Alejar" position="right" withArrow style={{ zIndex: 10000 }}>
        <ActionIcon
          size={36}
          variant="default"
          onClick={onClickZoomOut}
          aria-label="zoom-out-button"
          style={{ borderBottomLeftRadius: "100%", borderBottomRightRadius: "100%" }}
        >
          <Remove />
        </ActionIcon>
      </Tooltip>
    </ActionIcon.Group>
  );
};

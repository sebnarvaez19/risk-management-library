import { ActionIcon, Tooltip } from "@mantine/core";
import { ImageOutlined, MapOutlined } from "@mui/icons-material";
import { useMapContainer as defaultUseMapContainer } from "../../../store/useMapContainer";

interface BasemapButtonProps {
  useMapStore?: any;
}

export const BasemapButton = ({ useMapStore = defaultUseMapContainer }: BasemapButtonProps) => {
  const basemap = useMapStore((state: any) => state.basemap);
  const setBasemap = useMapStore((state: any) => state.setBasemap);
  const tooltipLabel = basemap === "map" ? "Satélite" : "Mapa";

  return (
    <Tooltip label={tooltipLabel} position="right" withArrow style={{ zIndex: 10000 }}>
      {basemap === "map" ? (
        <ActionIcon size={36} variant="default" onClick={() => setBasemap("image")} bdrs={"xl"}>
          <ImageOutlined />
        </ActionIcon>
      ) : (
        <ActionIcon size={36} variant="default" onClick={() => setBasemap("map")} bdrs={"xl"}>
          <MapOutlined />
        </ActionIcon>
      )}
    </Tooltip>
  );
};

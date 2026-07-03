import React from "react";
import { Center } from "@mantine/core";
import { HomeButton } from "./HomeButton";
import { LocationButton } from "./LocationButton";
import { ZoomButton } from "./ZoomButton";
import { BasemapButton } from "./BasemapButton";
import { useMapContainer as defaultUseMapContainer } from "../../../store/useMapContainer";

interface MapControlsProps {
  useMapStore?: any;
  defaultCenter?: [number, number];
  children?: React.ReactNode;
}

export const MapControls = ({
  useMapStore = defaultUseMapContainer,
  defaultCenter,
  children
}: MapControlsProps) => {
  return (
    <Center style={{ width: 48, gap: 4, position: "relative", top: "10px", left: "10px", flexDirection: "column", zIndex: 1000 }}>
      {children}
      <HomeButton useMapStore={useMapStore} defaultCenter={defaultCenter} />
      <LocationButton useMapStore={useMapStore} />
      <ZoomButton useMapStore={useMapStore} />
      <BasemapButton useMapStore={useMapStore} />
    </Center>
  );
};

import React from "react";
import { MapContainer, TileLayer } from "react-leaflet";
import { useMapContainer as defaultUseMapContainer } from "../../store/useMapContainer";
import { MainMapUpdater } from "./MainMapUpdater";

interface CraMapProps {
  useMapStore?: any;
  defaultCenter?: [number, number];
  defaultZoom?: number;
  jawgAccessToken?: string;
  children?: React.ReactNode;
}

export const CraMap = ({
  useMapStore = defaultUseMapContainer,
  defaultCenter = [10.6769886733, -74.9652266742],
  defaultZoom = 10,
  jawgAccessToken = "XnKSEzQMZxWKbrdxePWWk36HSJhZQyFVDuY1tMX5oDQ9LSpRUnfmW41sSLVJoC5h",
  children
}: CraMapProps) => {
  const basemap = useMapStore((state: any) => state.basemap);

  return (
    <div style={{ position: "relative", width: "100%", height: "100%" }}>
      <MapContainer
        center={defaultCenter}
        zoom={defaultZoom}
        zoomControl={false}
        style={{ position: "relative", width: "100%", height: "100%", zIndex: 10 }}
      >
        {basemap === "map" ? (
          <TileLayer
            attribution='<a href="https://www.jawg.io?utm_medium=map&utm_source=attribution" target="_blank">&copy; Jawg</a>'
            url={`https://tile.jawg.io/jawg-streets/{z}/{x}/{y}{r}.png?access-token=${jawgAccessToken}`}
          />
        ) : (
          <TileLayer
            attribution="Tiles &copy; Esri &mdash; Source: Esri, i-cubed, USDA, USGS, AEX, GeoEye, Getmapping, Aerogrid, IGN, IGP, UPR-EGP, and the GIS User Community"
            url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
          />
        )}
        <MainMapUpdater useMapStore={useMapStore} />
        {children}
      </MapContainer>
    </div>
  );
};

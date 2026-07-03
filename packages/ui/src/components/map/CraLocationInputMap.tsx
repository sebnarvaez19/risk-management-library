import { useEffect, useRef } from "react";
import { MapContainer, TileLayer, CircleMarker, Polygon, useMap, useMapEvents } from "react-leaflet";
import { DomEvent } from "leaflet";
import { Card, Group, Button, Text, Stack } from "@mantine/core";
import { Undo, DeleteSweep } from "@mui/icons-material";
import { useMapContainer as defaultUseMapContainer } from "../../store/useMapContainer";
import { MapControls } from "./controls/MapControls";

// A sub-component to bind map events and programmatic pans (for point mode)
const MapController = ({
  lat,
  lng,
  onChange,
}: {
  lat: number;
  lng: number;
  onChange: (lat: number, lng: number) => void;
}) => {
  const map = useMap();
  const isProgrammaticMove = useRef(false);

  // Sync map center programmatically when lat/lng props change from outside
  useEffect(() => {
    const currentCenter = map.getCenter();
    const diffLat = Math.abs(currentCenter.lat - lat);
    const diffLng = Math.abs(currentCenter.lng - lng);

    let timer: any;

    // Only pan if coordinate differences are significant to prevent feedback loops
    if (diffLat > 0.000001 || diffLng > 0.000001) {
      isProgrammaticMove.current = true;
      map.panTo([lat, lng], { animate: false });
      
      timer = setTimeout(() => {
        isProgrammaticMove.current = false;
      }, 100);
    }

    return () => {
      if (timer) {
        clearTimeout(timer);
      }
    };
  }, [lat, lng, map]);

  useMapEvents({
    move: () => {
      if (!isProgrammaticMove.current) {
        const center = map.getCenter();
        onChange(center.lat, center.lng);
      }
    },
  });

  return <CircleMarker center={[lat, lng]} radius={14} color="#ff4400" fillOpacity={0.8} />;
};

// A sub-component to handle polygon drawing events (for polygon mode)
const PolygonDrawer = ({
  coords,
  onChange,
}: {
  coords: [number, number][];
  onChange: (coords: [number, number][]) => void;
}) => {
  useMapEvents({
    click: (e) => {
      const newCoords = [...coords, [e.latlng.lat, e.latlng.lng] as [number, number]];
      onChange(newCoords);
    },
  });

  return (
    <>
      {coords.length > 0 && (
        <Polygon positions={coords} color="#ff4400" fillColor="#ff4400" fillOpacity={0.2} />
      )}
      {coords.map((pos, idx) => (
        <CircleMarker
          key={idx}
          center={pos}
          radius={6}
          color="#ff4400"
          fillColor="#ffffff"
          fillOpacity={1}
          eventHandlers={{
            click: () => {
              // Delete this vertex on click
              const newCoords = coords.filter((_, i) => i !== idx);
              onChange(newCoords);
            },
          }}
        />
      ))}
    </>
  );
};

// A control panel overlay for polygon mode
const PolygonControls = ({
  coords,
  onChange,
}: {
  coords: [number, number][];
  onChange: (coords: [number, number][]) => void;
}) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (containerRef.current) {
      DomEvent.disableClickPropagation(containerRef.current);
      DomEvent.disableScrollPropagation(containerRef.current);
    }
  }, []);

  const handleUndo = () => {
    if (coords.length > 0) {
      onChange(coords.slice(0, -1));
    }
  };

  const handleClear = () => {
    onChange([]);
  };

  return (
    <div
      ref={containerRef}
      style={{
        position: "absolute",
        top: "10px",
        right: "10px",
        zIndex: 1000,
        width: "240px",
        pointerEvents: "auto",
      }}
    >
      <Card shadow="sm" padding="xs" radius="md" withBorder>
        <Stack gap="xs">
          <Text size="xs" c="dimmed" style={{ fontFamily: "Lato, sans-serif", lineHeight: 1.3 }}>
            Haga clic en el mapa para añadir vértices. Haga clic en un círculo para eliminarlo.
          </Text>
          <Group gap="xs" grow>
            <Button
              size="xs"
              variant="light"
              color="orange"
              leftSection={<Undo style={{ fontSize: "14px" }} />}
              onClick={handleUndo}
              disabled={coords.length === 0}
              styles={{
                label: { fontFamily: "Lato, sans-serif" }
              }}
            >
              Deshacer
            </Button>
            <Button
              size="xs"
              variant="light"
              color="red"
              leftSection={<DeleteSweep style={{ fontSize: "14px" }} />}
              onClick={handleClear}
              disabled={coords.length === 0}
              styles={{
                label: { fontFamily: "Lato, sans-serif" }
              }}
            >
              Limpiar
            </Button>
          </Group>
        </Stack>
      </Card>
    </div>
  );
};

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

export const CraLocationInputMap = ({
  lat = 10.6769886733,
  lng = -74.9652266742,
  onChange = () => {},
  mode = "point",
  polygonCoords = [],
  onPolygonChange = () => {},
  useMapStore = defaultUseMapContainer,
  defaultZoom = 15,
  jawgAccessToken = "XnKSEzQMZxWKbrdxePWWk36HSJhZQyFVDuY1tMX5oDQ9LSpRUnfmW41sSLVJoC5h",
  h = 300,
  w = "100%",
}: CraLocationInputMapProps) => {
  const basemap = useMapStore((state: any) => state.basemap);

  // Choose center based on mode and existing coordinates
  const initialCenter: [number, number] =
    mode === "polygon" && polygonCoords.length > 0
      ? polygonCoords[0]
      : [lat, lng];

  return (
    <div style={{ position: "relative", width: w, height: h, borderRadius: "8px", overflow: "hidden" }}>
      <MapContainer
        center={initialCenter}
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
        
        <MapControls useMapStore={useMapStore} defaultCenter={initialCenter} />
        
        {mode === "polygon" ? (
          <>
            <PolygonDrawer coords={polygonCoords} onChange={onPolygonChange} />
            <PolygonControls coords={polygonCoords} onChange={onPolygonChange} />
          </>
        ) : (
          <MapController lat={lat} lng={lng} onChange={onChange} />
        )}
      </MapContainer>
    </div>
  );
};

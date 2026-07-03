# AI Agent Integration Guide for @cra-risk-management/ui

This document provides exact TypeScript interfaces, export signatures, and integration patterns for Google Antigravity or other AI coding subagents working with the `@cra-risk-management/ui` library.

---

## 1. Import Reference

All unified components are exported from the package root:
```typescript
import {
  CraThemeProvider,
  NavBar,
  ColorSchemeToggler,
  CraCard,
  CraCardHeader,
  CraCardImage,
  CraCardBody,
  CraCardChip,
  CraCardFooter,
  CraCardInfoRow,
  CraPanel,
  CraPanelHeader,
  CraPanelBody,
  CraPanelFooter,
  CraMap,
  MapControls,
  CraLocationInputMap,
  CraDataCardList,
  CraDataCardEntry,
  CraLayerSelector,
  CraLayerSelectorOption,
} from "@cra-risk-management/ui";
```

---

## 2. Component API Reference & Interfaces

### 2.1 Overlays (`CraPanel`)
Harmonized panel overlays. Standardized dimensions are calculated natively from the `size` prop:
- `"sm"`: `360px` desktop / `96dvw` mobile (ideal for login, config toggles).
- `"md"`: `60dvw` desktop / `96dvw` mobile (ideal for capture forms, detailed points).
- `"xl"`: `80dvw` desktop / `96dvw` mobile (ideal for filters, reports, complex index data).

```typescript
export interface CraPanelProps {
  opened: boolean;
  onClose: () => void;
  size?: "sm" | "md" | "xl";
  children: React.ReactNode;
}

export interface CraPanelHeaderProps {
  title: string;
  onClose: () => void;
}
```

**Usage Pattern**:
```typescript
<CraPanel opened={isOpen} onClose={handleClose} size="md">
  <CraPanelHeader title="Panel Title" onClose={handleClose} />
  <CraPanelBody>
    {/* Body content scrollable natively */}
  </CraPanelBody>
  <CraPanelFooter>
    <Button onClick={handleClose}>Cerrar</Button>
  </CraPanelFooter>
</CraPanel>
```

---

### 2.2 Standard Cards (`CraCard`)
```typescript
export interface CraCardProps {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  position?: "absolute" | "relative" | "static" | "fixed";
  top?: string | number;
  right?: string | number;
  bottom?: string | number;
  left?: string | number;
  zIndex?: number;
  w?: string | number;
  h?: string | number;
  miw?: string | number;
  mih?: string | number;
  p?: string | number;
  onClick?: React.MouseEventHandler<HTMLDivElement>;
  shadow?: string;
  radius?: string | number;
  withBorder?: boolean;
}
```

**Usage Pattern**:
```typescript
<CraCard
  position="absolute"
  top="10px"
  right="10px"
  zIndex={1000}
  w={300}
  h={488}
  onClick={handleClick}
>
  <CraCardImage src={imageUrl} imageNotFoundMessage="Sin Imagen" height={160} />
  <CraCardHeader title="Card Title" subtitle="Card Subtitle" />
  <CraCardBody lineClamp={3}>Main body text clamp at 3 lines</CraCardBody>
  <CraCardFooter>
    <CraCardChip label="Pill Label" color="blue" variant="filled" />
  </CraCardFooter>
</CraCard>
```

---

### 2.3 Interactive Location Maps (`CraLocationInputMap`)
Controlled map wrapper that supports capturing either a single coordinate (point mode) or an array of coordinates (polygon mode).

```typescript
export interface CraLocationInputMapProps {
  lat?: number;                   // Active center latitude (point mode)
  lng?: number;                   // Active center longitude (point mode)
  onChange?: (lat: number, lng: number) => void; // Center change callback (point mode)
  mode?: "point" | "polygon";     // Default: "point"
  polygonCoords?: [number, number][]; // Array of vertices (polygon mode)
  onPolygonChange?: (coords: [number, number][]) => void; // Vertices change callback (polygon mode)
  useMapStore?: any;              // Optional Zustand store hook (syncs basemaps)
  defaultZoom?: number;           // Zoom level (default: 15)
  jawgAccessToken?: string;
  h?: string | number;            // Height (default: 300)
  w?: string | number;            // Width (default: "100%")
}
```

**Point Capture Usage**:
```typescript
<CraLocationInputMap
  lat={state.latitude}
  lng={state.longitude}
  onChange={(lat, lng) => updateCoordinates(lat, lng)}
  h={400}
/>
```

**Polygon Capture Usage**:
```typescript
<CraLocationInputMap
  mode="polygon"
  polygonCoords={state.polygonCoords} // Type: [number, number][]
  onPolygonChange={(coords) => updatePolygonCoords(coords)}
  h={400}
/>
```

---

### 2.4 Lists & Feed Views (`CraDataCardList`)
Optimized vertical scrolling stack that manages scroll boundaries and empty states.

```typescript
export interface CraDataCardListProps {
  children?: React.ReactNode;
  h?: string | number;
  maxHeight?: string | number;
  emptyMessage?: string; // Default: "No hay datos disponibles."
  isEmpty?: boolean;
}

export interface CraDataCardEntryProps {
  info: string;
  date?: string;
  image?: string | null;
  imageNotFoundMessage?: string; // Default: "Imagen no disponible."
  onClick?: React.MouseEventHandler<HTMLDivElement>;
  h?: number | string; // Default: 90px on desktop, 80px on mobile (thin feed card)
  lineClamp?: number; // Default: 3
}
```

**Usage Pattern**:
```typescript
<CraDataCardList isEmpty={items.length === 0} emptyMessage="No hay registros.">
  {items.map((item) => (
    <CraDataCardEntry
      key={item.id}
      info={item.description}
      date={item.createdAt}
      image={item.image_id ? getImageUrl(item.image_id) : null}
      onClick={() => handleSelectItem(item.id)}
    />
  ))}
</CraDataCardList>
```

---

### 2.5 Layer Selectors (`CraLayerSelector`)
Visual list selectors styled as interactive card checkboxes/radios.

```typescript
export interface CraLayerSelectorProps {
  children?: React.ReactNode;
}

export interface CraLayerSelectorOptionProps {
  value: string;
  checked: boolean;
  onChange: (value: string) => void;
  label: string;
  description?: string;
  avatarLetters: string;
  avatarColor?: string; // Default: "blue" (supports any Mantine theme colors)
  color?: string; // Optional override border color
}
```

**Usage Pattern**:
```typescript
<CraLayerSelector>
  <CraLayerSelectorOption
    value="layer1"
    checked={activeLayer === "layer1"}
    onChange={setActiveLayer}
    label="Cuerpos de agua"
    description="Monitoreo de cuerpos de agua"
    avatarLetters="CA"
    avatarColor="blue"
  />
  <CraLayerSelectorOption
    value="layer2"
    checked={activeLayer === "layer2"}
    onChange={setActiveLayer}
    label="Cuencas"
    description="Subcuencas e índices de calidad"
    avatarLetters="CU"
    avatarColor="orange"
  />
</CraLayerSelector>
```

---

## 3. Important Implementation Rules

1. **Leaflet Click Leak Prevention**:
   When rendering elements (like `CraCard` or legends) directly inside `CraMap` children, DOM clicks bubble up to the Leaflet map, triggering the map's click event. Always wrap custom map overlays inside a ref div and block event propagation:
   ```typescript
   import L from "leaflet";

   const overlayRef = useRef<HTMLDivElement>(null);
   useEffect(() => {
     if (overlayRef.current) {
       L.DomEvent.disableClickPropagation(overlayRef.current);
       L.DomEvent.disableScrollPropagation(overlayRef.current);
     }
   }, []);
   ```

2. **Vite Workspaces Re-bundling Cache**:
   Vite caches pre-bundled workspace dependencies in `node_modules/.vite/deps`. When making modifications to `@cra-risk-management/ui`, you must run the build inside `packages/ui` first. Then, run the host applications with `npx vite --force` to invalidate pre-bundled dependency caches.

# Analysis of Custom Elements (Implemented Outside the UI Library)

This report reviews the components and modules that remain implemented locally within the host applications (**`critical-points`** and **`geovisor-ambiental`**), rather than being supplied by the shared `@cra-risk-management/ui` component library.

---

## 1. Domain-Specific Control & Form Inputs

While the library manages overlays and containers (`CraPanel`, `CraCard`), input-binding controls are implemented within each app's local repository due to their direct connection with app-specific state.

| Element Name | Location | Description |
| :--- | :--- | :--- |
| **Capture Input Selectors** | `critical-points` | Dropdowns (`SelectMunicipality.tsx`, `SelectEventType.tsx`, `SelectEventZone.tsx`) and fields (`InputImage.tsx`, `TextAreaDescription.tsx`) bound to local validation state. |
| **Coordinate Numeric Inputs** | `critical-points` | `InputLatitude.tsx` and `InputLongitude.tsx` which debounce updates to update the `useMapContainer` store. |
| **Parameter Selectors** | `geovisor-ambiental` | `AquiferParameterSelector.tsx`, `MeasurementParameterSelector.tsx`, and `SubbasinIndexControls.tsx` which control indicators (e.g., concession states, time periods, and chemical parameters). |

---

## 2. Map Renderers, Layers, & Event Listeners

Map overlays and Leaflet event loops are custom-tailored to the feature geometry and styles of each application's data.

- **Map Event Bindings**:
  - `MapEvents.tsx` (`critical-points`): Listens for clicks on empty map areas to clear selected points.
  - `MapEvents.tsx` (`geovisor-ambiental`): Intercepts map events to dynamically clear selected subbasins, aquifers, or water bodies without interrupting control interaction.
- **Marker Clusters**:
  - `Markers.tsx` and `SelectedMarker.tsx` (`critical-points`): Custom marker rendering logic that reads geoJSON and groups them using Leaflet clusters.
- **Dynamic GeoJSON Layer Rendering**:
  - `DataLayers.tsx` (`geovisor-ambiental`): Governs styling policies (`getWaterBodyStyle`, `getSubbasinStyle`, `getAquiferStyle`) based on values from the state store (e.g., water category, annual recharge bounds, subbasin indexes).
- **Interpolation Overlays**:
  - `MeasurementInterpolationLayer.tsx` (`geovisor-ambiental`): Interpolates data coordinates to render color gradients over water body layers.

---

## 3. Scale Indicators & Data Legends

Colorbar scales and legends are tailored to the physical parameters and measurement ranges of environmental layers.

- **Colorbar Scales**:
  - `AquiferRechargeColorbar.tsx`: Displays annual recharge bounds.
  - `MeasurementColorbar.tsx`: Displays scales for parameters like pH, Dissolved Oxygen, and Nitrates.
- **Custom Legends**:
  - `SubbasinsLegend.tsx` and `WaterBodiesLegend.tsx`: Renders legends referencing regional classifications.

---

## 4. App State Stores

Zustand stores are kept local to decouple the UI library from the application's API endpoints and state.

- **`critical-points` Stores**: `useCriticalPoints.ts`, `useSelectedPoint.ts`, `useShowContainers.ts`, `useMapContainer.ts`.
- **`geovisor-ambiental` Stores**: `useAquifersStore.ts`, `useSubbasinsStore.ts`, `useWaterBodiesStore.ts`, `useMapContainer.ts`.

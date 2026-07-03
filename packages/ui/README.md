# @cra-risk-management/ui

Standardized UI Component Library for CRA Risk Management Monorepo applications (`critical-points` and `geovisor-ambiental`).

---

## Installation

Ensure you have `@mantine/core` and `@mantine/hooks` configured in your project. Add the library to your dependencies:

```json
"dependencies": {
  "@cra-risk-management/ui": "workspace:*"
}
```

Import global styles in your application entry file (e.g. `App.tsx` or `main.tsx`):

```typescript
import "@mantine/core/styles.css";
import "@cra-risk-management/ui/dist/ui.css"; // Optional custom library styles
```

Wrap your root application with `CraThemeProvider`:

```typescript
import { CraThemeProvider } from "@cra-risk-management/ui";

function App() {
  return (
    <CraThemeProvider>
      <YourAppContent />
    </CraThemeProvider>
  );
}
```

---

## Components Summary

### 1. Structure & Layout
- **`CraThemeProvider`**: Sets up custom Mantine theme configurations (colors, fonts).
- **`NavBar`**: Navigation header bar with branding slots.
- **`ColorSchemeToggler`**: Light/Dark theme switch button.
- **`PanelButtons` & `PanelButton` & `InfoButton`**: Floating control actions stacked at the bottom of the map.

### 2. Standardized Cards (`CraCard`)
Standardized responsive container blocks.
- **`CraCard`**: Parent card wrapper.
- **`CraCardHeader`**: Title/Subtitle block.
- **`CraCardImage`**: Rounded top cover image.
- **`CraCardBody`**: Main paragraph/content block with line clamping support.
- **`CraCardChip`**: Category pills.
- **`CraCardFooter`**: Footer actions container.
- **`CraCardInfoRow`**: Grid-aligned key-value display rows.

### 3. Responsive Overlays (`CraPanel`)
Harmonized panel overlays with responsive widths/heights (desktop/mobile defaults).
- **`CraPanel`**: Backdrop dialog. Takes `size` (`"sm"`, `"md"`, `"xl"`).
- **`CraPanelHeader`**: Title block with built-in close action.
- **`CraPanelBody`**: Scrollable body content.
- **`CraPanelFooter`**: Footer button layout.

### 4. Interactive Maps
Leaflet containers synced to store state.
- **`CraMap`**: Standard Leaflet map pane.
- **`MapControls`**: Float-overlay control buttons (Zoom, Home, Geolocation, Basemap).
- **`CraLocationInputMap`**: Controlled point and polygon coordinate capture map.

### 5. Lists & Feeds (`CraDataCardList`)
Generic scrolled list containers for feeds.
- **`CraDataCardList`**: Handles scroll boxes and empty states.
- **`CraDataCardEntry`**: Feeds list cards with a square `1:1` cover image.

### 6. Layer Selectors (`CraLayerSelector`)
Option selection panel lists styled as interactive cards.
- **`CraLayerSelector`**: Wrapper box.
- **`CraLayerSelectorOption`**: Option cards with radio selects, colored initials avatars, and labels.

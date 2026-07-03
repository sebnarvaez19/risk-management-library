import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import dts from "vite-plugin-dts";
import { resolve } from "path";

export default defineConfig({
  plugins: [
    react(),
    dts({
      insertTypesEntry: true,
      tsconfigPath: "./tsconfig.json",
    }),
  ],
  build: {
    lib: {
      entry: resolve(__dirname, "src/index.ts"),
      name: "CraRiskManagementUI",
      formats: ["es", "cjs"],
      fileName: (format) => `ui.${format === "es" ? "js" : "cjs"}`,
    },
    rollupOptions: {
      external: [
        "react",
        "react/jsx-runtime",
        "react-dom",
        "leaflet",
        "react-leaflet",
        "react-geolocated",
        "zustand",
        "@mantine/core",
        "@mantine/hooks",
        "@mui/icons-material",
        "@emotion/react",
        "@emotion/styled",
      ],
      output: {
        globals: {
          react: "React",
          "react/jsx-runtime": "ReactJsxRuntime",
          "react-dom": "ReactDOM",
          leaflet: "L",
          "react-leaflet": "ReactLeaflet",
          "react-geolocated": "ReactGeolocated",
          zustand: "Zustand",
          "@mantine/core": "MantineCore",
          "@mantine/hooks": "MantineHooks",
          "@mui/icons-material": "MuiIcons",
        },
      },
    },
  },
});

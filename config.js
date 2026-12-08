// Edit these settings, save this file, and reload the map.
const mapConfig = {
  colorScheme: "dark",
  colors: {
    "page-background": "rgb(219, 224, 228)",
    "text-color": "#323639",
    "muted-text": "#555759",
    "water-color": "#f3f4e7",
    "country-fill": "#eeefd1",
    "country-border": "rgb(91, 91, 91)",
    "country-hover": "#364c60",
    "frame-border": "#3d5165",
    "pie-border": "#777777",
    "slice-border": "#737373",
  },
  religionColors: {
    Christian: "#80a0d0",
    Muslim: "#33983c",
    Other: "#d81313",
    Unaffiliated: "#b9b9b9",
  },
  maxPieRadius: 68,
  countryBorderWidth: 0.25,
  pieBorderWidth: 0.25,
  // Set above 0 (for example 0.35) to outline slices, including their outer arcs.
  sliceBorderWidth: 0.25,
  // Crop anchors are [longitude, latitude]; padding is in SVG units.
  crop: {
    west: [-9.6, 38.7],
    east: [38, 42],
    padding: 16,
    // Vertical frame in SVG units (full height: 0 to 740).
    top: 120,
    bottom: 708,
  },
};

// Edit these settings, save this file, and reload the map.
const mapConfig = {
  colorScheme: "dark",
  colors: {
    "page-background": "#fdfef8",
    "text-color": "#323639",
    "muted-text": "#555759",
    "water-color": "#fdfef8",
    "country-fill": "#fcfae9",
    "country-border": "rgb(91, 91, 91)",
    "country-hover": "#e7e5dd",
    "frame-border": "#3d5165",
    "pie-border": "#777777",
    // Outer pie outline while its country or chart is hovered.
    "pie-hover-border": "#323639",
    "slice-border": "#737373",
  },
  religionColors: {
    Christian: "#91b2ed",
    Muslim: "#098147",
    Other: "#f21031",
    Unaffiliated: "#bbb9ae",
  },
  // Tooltip sizes and spacing are in screen pixels; names fit the longest label.
  tooltip: {
    nameBarGap: 10,
    barCountGap: 8,
    barWidth: 100,
    barHeight: 18,
    padding: 12,
    rowPadding: 3,
    borderWidth: 1,
    borderRadius: 3,
    fontSize: 12,
    headingFontSize: 15,
    labelFontSize: 11,
    labelInset: 2,
    // Moves percentage labels down from center; 0 centers them.
    labelOffsetY: 1,
    // Space from the chart to the tooltip; from the pointer when no chart exists.
    pointerGap: 16,
    shadow: "0 8px 28px rgba(0, 0, 0, 0.2)",
    colors: {
      background: "#fdfef8",
      text: "#323639",
      "muted-text": "#555759",
      border: "#777777",
      "bar-track": "#fcfae900",
      // Percentage text on light and dark bar fills, respectively.
      "light-bar-text": "#000000",
      "dark-bar-text": "#ffffff",
    },
  },
  maxPieRadius: 75,
  // Map height is limited to 100vh minus this many pixels.
  mapHeightOffset: 25,
  countryBorderWidth: 0.25,
  pieBorderWidth: 0.25,
  // Outer pie outline width on hover, in screen pixels.
  pieHoverBorderWidth: 1,
  // Set true to show country abbreviations on the pie map.
  showCountryLabels: false,
  // Show debug collision circles for treemaps (set to false for production).
  showDebugCollisionCircles: false,
  // Set to "none", "land" (border around land), "land-frame" (rectangular frame only where land touches it), or "full" (full rectangular frame)
  frameType: "none",
  frameStrokeWidth: 1.5,
  // Country-label halo in the water color; 0 disables it, 2 restores it.
  labelOutlineWidth: 0,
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

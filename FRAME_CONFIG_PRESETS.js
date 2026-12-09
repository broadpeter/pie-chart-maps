// Frame Configuration Presets
// Copy any complete config section below to config.js to try different frame styles

// ============================================================================
// PRESET 1: Minimal (Default - No Frame)
// Best for: Digital dashboards, web, minimalist design
// ============================================================================
const preset_minimal = {
  frameType: "none",
  // frameStrokeWidth: (not needed when frameType is "none")
};

// ============================================================================
// PRESET 2: Subtle Land Border
// Best for: Web, editorial, natural geographic boundary
// ============================================================================
const preset_subtle_land = {
  frameType: "land",
  frameStrokeWidth: 1.0,
  colors: {
    "frame-border": "#aaaaaa",  // Light gray
  },
};

// ============================================================================
// PRESET 3: Standard Land Border (Editorial)
// Best for: Magazines, editorial, geographic emphasis
// ============================================================================
const preset_editorial_land = {
  frameType: "land",
  frameStrokeWidth: 1.5,
  colors: {
    "frame-border": "#333333",  // Dark gray
  },
};

// ============================================================================
// PRESET 4: Bold Land Border
// Best for: Posters, displays, strong geographic framing
// ============================================================================
const preset_bold_land = {
  frameType: "land",
  frameStrokeWidth: 2.5,
  colors: {
    "frame-border": "#1a1a1a",  // Very dark
  },
};

// ============================================================================
// PRESET 5: Formal Full Frame
// Best for: Published maps, books, traditional cartography
// ============================================================================
const preset_formal_full = {
  frameType: "full",
  frameStrokeWidth: 2.0,
  colors: {
    "frame-border": "#000000",  // Black
  },
};

// ============================================================================
// PRESET 6: Traditional Full Frame
// Best for: Academic papers, formal reports, classic style
// ============================================================================
const preset_traditional_full = {
  frameType: "full",
  frameStrokeWidth: 1.5,
  colors: {
    "frame-border": "#333333",  // Dark gray
  },
};

// ============================================================================
// PRESET 7: Elegant Full Frame
// Best for: Premium publications, luxury presentation
// ============================================================================
const preset_elegant_full = {
  frameType: "full",
  frameStrokeWidth: 2.5,
  colors: {
    "frame-border": "#2d4e7b",  // Deep blue
  },
};

// ============================================================================
// PRESET 8: Minimal Full Frame
// Best for: Web, modern, light-touch framing
// ============================================================================
const preset_minimal_full = {
  frameType: "full",
  frameStrokeWidth: 1.0,
  colors: {
    "frame-border": "#cccccc",  // Light gray
  },
};

// ============================================================================
// PRESET 9: Custom - Blue Land Border
// Best for: Geographic data, water/ocean emphasis
// ============================================================================
const preset_blue_land = {
  frameType: "land",
  frameStrokeWidth: 1.5,
  colors: {
    "frame-border": "#2d5aa8",  // Deep blue
  },
};

// ============================================================================
// PRESET 10: Custom - Red Land Border
// Best for: Political maps, emphasis, contrast
// ============================================================================
const preset_red_land = {
  frameType: "land",
  frameStrokeWidth: 1.5,
  colors: {
    "frame-border": "#c41e3a",  // Deep red
  },
};

// ============================================================================
// HOW TO USE THESE PRESETS
// ============================================================================
// 1. Copy the entire preset object (all three properties)
// 2. Paste the values into your config.js:
//
//    const mapConfig = {
//      // ... all your existing config ...
//      
//      // Paste the frame preset here:
//      frameType: "land",
//      frameStrokeWidth: 1.5,
//      colors: {
//        "frame-border": "#333333",
//        // ... rest of your colors ...
//      },
//    };
//
// 3. Save config.js
// 4. Reload your map in the browser
// 5. The new frame style should appear immediately

// ============================================================================
// FRAME TYPE GUIDE
// ============================================================================
//
// "none"
//   └─ No frame, minimal design
//      Good for: Web, dashboards, modern aesthetics
//
// "land"
//   └─ Frame traces coastline and country boundaries
//      Good for: Editorial, geographic focus, natural framing
//      Effect: Dynamic - adapts to displayed countries
//
// "full"
//   └─ Rectangular frame around entire map viewport
//      Good for: Print, formal publications, traditional maps
//      Effect: Static - always rectangular regardless of content

// ============================================================================
// STROKE WIDTH RECOMMENDATIONS
// ============================================================================
//
// frameStrokeWidth: 0.75   - Very thin (subtle, requires larger viewport)
// frameStrokeWidth: 1.0    - Thin (minimal, clean, web-friendly)
// frameStrokeWidth: 1.5    - Standard (default, balanced, editorial)
// frameStrokeWidth: 2.0    - Medium (prominent, printed materials)
// frameStrokeWidth: 2.5    - Bold (strong, displays, posters)
// frameStrokeWidth: 3.0+   - Extra bold (very strong emphasis)

// ============================================================================
// COLOR RECOMMENDATIONS
// ============================================================================
//
// Black/Dark:          Good for formal, printed, traditional
// - "#000000" (black)
// - "#1a1a1a" (very dark)
// - "#333333" (dark gray)
//
// Gray:                Good for subtle, balanced, editorial
// - "#666666" (medium gray)
// - "#aaaaaa" (light gray)
// - "#cccccc" (very light gray)
//
// Blue:                Good for geographic, water, professional
// - "#2d5aa8" (deep blue)
// - "#3d5165" (slate blue - default)
//
// Colors:              Good for specific use cases
// - "#c41e3a" (red - political, contrast)
// - "#2d7a2d" (green - environmental)
// - "#8b4513" (brown - earth, traditional)

// ============================================================================
// SAVE THIS FILE FOR REFERENCE
// You can use these presets anytime to quickly switch frame styles
// ============================================================================

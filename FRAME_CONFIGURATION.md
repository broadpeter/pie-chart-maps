# Frame Configuration Guide

## Overview
Your maps now support optional frame borders with three distinct types:

1. **`"none"`** (default) - No frame border
2. **`"land"`** - Frame that traces the outline of all displayed land features
3. **`"full"`** - Full rectangular frame around the entire map viewport

## Configuration

Edit the `config.js` file to set your preferred frame type:

```javascript
const mapConfig = {
  // Set to "none", "land" (border around land), or "full" (full rectangular frame)
  frameType: "none",
  frameStrokeWidth: 1.5,
  
  // Frame color (uses the frame-border color)
  colors: {
    "frame-border": "#3d5165",
    // ... other colors
  },
};
```

## Frame Types

### "none" (Default)
No frame is drawn around the map. This is the default setting.

**Example config:**
```javascript
frameType: "none"
```

### "land"
A frame that traces the perimeter of all displayed land features (all countries shown on the map). This creates a natural border that follows the coastlines and country boundaries.

**Perfect for:**
- Editorial maps where you want to emphasize the mapped region
- Focusing attention on the data-rich land area
- Maps where the ocean/background is not part of the visual story

**Example config:**
```javascript
frameType: "land",
frameStrokeWidth: 1.5,  // Adjust thickness as needed
colors: {
  "frame-border": "#3d5165",
}
```

### "land-frame" (NEW)
A rectangular frame that only appears where it touches land—creating a segmented rectangular frame effect. The frame box stays at the viewport edges, but only the parts touching coastlines/country boundaries are drawn.

**Perfect for:**
- Editorial/professional maps with formal rectangular composition
- When you want formal framing but to keep ocean areas "open"
- Maps emphasizing geographic boundaries while maintaining structured layout
- Academic and professional publications

**Example config:**
```javascript
frameType: "land-frame",
frameStrokeWidth: 1.5,  // Adjust thickness as needed
colors: {
  "frame-border": "#3d5165",
}
```

### "full"
A complete rectangular frame that encompasses the entire SVG viewport. This creates a traditional map border.

**Perfect for:**
- Publication-ready maps
- Maps that benefit from a formal framing
- Consistency with other rectangular charts

**Example config:**
```javascript
frameType: "full",
frameStrokeWidth: 1.5,  // Adjust thickness as needed
colors: {
  "frame-border": "#3d5165",
}
```

## Customization

### Frame Stroke Width
Adjust the thickness of the frame border:

```javascript
frameStrokeWidth: 1.5,  // Default
frameStrokeWidth: 2.0,  // Thicker
frameStrokeWidth: 1.0,  // Thinner
```

### Frame Color
Customize the frame color via the `frame-border` color property:

```javascript
colors: {
  "frame-border": "#3d5165",      // Current (dark slate)
  "frame-border": "#cccccc",      // Light gray
  "frame-border": "#000000",      // Black
  "frame-border": "rgba(0,0,0,0.3)",  // Semi-transparent
}
```

## Applied to All Maps

The frame configuration applies uniformly to all maps:
- **index.html** - Religion map (4 categories)
- **denominations.html** - Denomination map (6 categories)
- **treemap.html** - Treemap visualization

All maps read the same `config.js` file, so you only need to update one location to change the frame style across all visualizations.

## Technical Implementation

### "land" Frame Implementation
- Uses D3 and TopoJSON to extract the external boundaries of all displayed countries
- Creates a mesh of only the exterior arcs (no internal country borders)
- Automatically adapts to changes in `displayedNames` (which countries are shown)

### "full" Frame Implementation
- Draws a rectangle using the SVG viewBox dimensions
- Covers the entire viewport

### CSS Styling
Frame elements use the `.map-frame` class:
```css
.map-frame {
  fill: none;
  stroke: var(--frame-border, #3d5165);
  vector-effect: non-scaling-stroke;
  pointer-events: none;
}
```

The `vector-effect: non-scaling-stroke` ensures the frame stroke width remains consistent when the viewport scales.

## Examples

### Light Publication Style
```javascript
frameType: "full",
frameStrokeWidth: 2.0,
colors: {
  "frame-border": "#000000",
}
```

### Subtle Land Border
```javascript
frameType: "land",
frameStrokeWidth: 1.0,
colors: {
  "frame-border": "#cccccc",
}
```

### No Frame (Minimal Design)
```javascript
frameType: "none"
```

## Validation

The configuration is validated on page load. Invalid `frameType` values will be treated as `"none"`. Valid values are:
- `"none"`
- `"land"`
- `"land-frame"` (rectangular frame only where touching land)
- `"full"`

## Browser Support

The frame implementation uses standard D3, TopoJSON, and SVG features supported in all modern browsers (Chrome, Firefox, Safari, Edge).

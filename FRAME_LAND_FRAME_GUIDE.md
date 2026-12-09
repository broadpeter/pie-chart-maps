# "land-frame" Configuration Guide

## Overview

The **`"land-frame"`** frame type creates a rectangular frame border that **only appears where the frame boundary touches land**.

This creates a segmented rectangular frame effect where:
- The frame rectangle stays at the edges of your viewport
- But the frame border is only drawn where it intersects with country coastlines
- Sections of the frame that would be over water/ocean are invisible

## Visual Explanation

### "full" (Full Rectangle)
```
╔═══════════════════════════╗
║ Water   EUROPE   Water    ║
║ Land    LAND     Land      ║  ← Frame drawn everywhere
║ Water   LAND     Water     ║
╚═══════════════════════════╝
```

### "land-frame" (Rectangle Only Over Land)
```
╭─────────────────────────╮
│ Water   EUROPE   Water   │
│ ├─────  LAND  ─────┤    │  ← Frame only where touching land
│ Water   LAND   Water │    │
└─────────────────────────┘
```

The frame segments only appear where the rectangle's boundary aligns with land areas.

## Usage

### Enable "land-frame"

In `config.js`:
```javascript
frameType: "land-frame",
frameStrokeWidth: 1.5,
colors: {
  "frame-border": "#3d5165",
}
```

Then reload your map.

## Frame Types Comparison

| Type | Appearance | Best For |
|------|-----------|----------|
| `"none"` | No frame | Minimal, web, modern |
| `"land"` | Border following all coastlines | Geographic focus, editorial |
| **`"land-frame"`** | **Rectangular frame only where touching land** | **Professional, editorial with formal framing** |
| `"full"` | Complete rectangular frame | Print, formal, traditional |

## When to Use "land-frame"

**Perfect for:**
- Editorial publications wanting both geographic and formal framing
- Maps where you want a rectangular composition but only frame the land
- Professional reports combining geographic authenticity with formal styling
- When water/ocean should feel "open" but land should be "framed"

**Example use cases:**
- Magazine spread with geographic maps
- Academic papers emphasizing land regions
- Atlases and geographic publications
- Travel publications

## Implementation Details

### How It Works

1. **Frame rectangle defined:** Creates a rectangular boundary at the viewport edges (0,0 to 960,740)
2. **Land mesh extracted:** Identifies all coastlines and country boundaries for displayed countries
3. **Clipping applied:** Uses SVG clip-path to mask the frame rectangle to only show where it touches land
4. **Result:** Frame appears as disconnected segments only where the rectangle edge intersects with land

### Technical

```javascript
// Frame rectangle bounds
const x0 = 0, y0 = 0, x1 = 960, y1 = 740;

// Land mesh from displayed countries
const landMesh = topojson.mesh(world, ...);

// Create clip-path from land mesh
// Apply clip-path to frame rectangle
// Result: Frame only visible where it intersects land
```

## Customization

### Stroke Width
```javascript
frameStrokeWidth: 1.0    // Thin
frameStrokeWidth: 1.5    // Standard (default)
frameStrokeWidth: 2.0    // Medium
frameStrokeWidth: 3.0    // Bold
```

### Frame Color
```javascript
colors: {
  "frame-border": "#3d5165",   // Current (slate-blue)
  "frame-border": "#000000",   // Black
  "frame-border": "#333333",   // Dark gray
  "frame-border": "#cccccc",   // Light gray
}
```

## Example Configurations

### Professional Editorial
```javascript
frameType: "land-frame",
frameStrokeWidth: 1.5,
colors: {
  "frame-border": "#333333",  // Dark gray
}
```

### Formal Publication
```javascript
frameType: "land-frame",
frameStrokeWidth: 2.0,
colors: {
  "frame-border": "#000000",  // Black
}
```

### Subtle Geographic Frame
```javascript
frameType: "land-frame",
frameStrokeWidth: 1.0,
colors: {
  "frame-border": "#666666",  // Medium gray
}
```

## Responsive Behavior

The "land-frame" border:
- ✅ Scales properly with viewport changes
- ✅ Maintains consistent stroke width via `vector-effect: non-scaling-stroke`
- ✅ Adapts dynamically to displayed countries
- ✅ Works on all viewport sizes (desktop, tablet, mobile)

## Browser Support

Fully compatible with all modern browsers:
- Chrome/Chromium ✓
- Firefox ✓
- Safari ✓
- Edge ✓

Uses standard SVG clip-path, no special polyfills needed.

## Comparison with Other Frame Types

### "land-frame" vs "land"
- **"land":** Traces entire coastline/country boundary perimeter
- **"land-frame":** Rectangular frame only where it touches the coastline
- **Use "land"** for geographic emphasis
- **Use "land-frame"** for rectangular composition with geographic integrity

### "land-frame" vs "full"
- **"land-frame":** Frame only where touching land (selective/editorial)
- **"full":** Complete rectangular frame on all sides (formal/traditional)
- **Use "land-frame"** to keep water feeling open
- **Use "full"** for enclosed, formal appearance

## Troubleshooting

**Frame doesn't appear?**
- Reload page (Ctrl+Shift+R or Cmd+Shift+R)
- Verify `frameType: "land-frame"`
- Check browser console for errors

**Frame appears in wrong places?**
- Verify coastline data is correct in world topology
- Check that displayed countries list is accurate
- Ensure viewport bounds are correct (should be 0,0 to 960,740)

**Frame looks incomplete?**
- This is expected! "land-frame" only shows where the rectangle edge touches land
- If your map has water on most edges, the frame will be minimal
- Use "full" if you want a complete rectangular frame

## Tips & Tricks

1. **Layer with other elements:** Frame works well layered with country labels
2. **Color matching:** Match frame color to country borders for seamless integration
3. **Thickness variation:** Experiment with 1.5-2.0 for most publications
4. **Switch easily:** Change `frameType` to try different styles
5. **Test responsiveness:** Check frame appearance at different viewport sizes

## Configuration Summary

```javascript
// In config.js:

// Enable land-frame
frameType: "land-frame",

// Customize appearance
frameStrokeWidth: 1.5,
colors: {
  "frame-border": "#333333",
}

// Adjust as needed and reload the map
```

---

For more frame options, see [FRAME_DOCUMENTATION_INDEX.md](FRAME_DOCUMENTATION_INDEX.md)

# Frame Type Examples

## Visual Comparison

This guide explains what each frame type looks like and when to use it.

---

## Frame Type: "none" (Default)

### What it looks like
- No border around the map
- The map extends edge-to-edge
- Background (water/ocean color) is visible at edges
- Clean, modern, minimal appearance

### Best for
- Digital/web presentations
- Interactive dashboards
- Minimalist designs
- When the focus should be entirely on the data

### Config
```javascript
frameType: "none"
```

### Example appearance
```
┌─────────────────────────────────┐
│                                 │
│    ~water~  EUROPE  ~water~    │
│       [pie charts on map]       │
│    ~water~  ~water~  ~water~    │
│                                 │
└─────────────────────────────────┘
(no actual border drawn)
```

---

## Frame Type: "land"

### What it looks like
- Thin line that traces all coastlines and country boundaries
- Frame follows the natural outline of the mapped region
- Water/ocean is NOT inside the frame
- Creates a natural, geographic boundary
- Professional, editorial appearance

### Best for
- Editorial publications
- Geographic focus
- Maps emphasizing regional identity
- Professional reports where you want natural geographic framing
- When you want to distinguish land from water/background

### Config
```javascript
frameType: "land",
frameStrokeWidth: 1.5,
colors: {
  "frame-border": "#3d5165",
}
```

### Example appearance
```
┌──────────────────────────────────┐
│                                  │
│    water   ╭─────────────────╮   │
│         ┌──┤  EUROPE (land)  ├─┐ │
│    water │  │  [pie charts]  │ │ water
│         └──┤                 ├─┘ │
│            ╰─────────────────╯   │
│    water                   water  │
│                                  │
└──────────────────────────────────┘
(frame traces the outline of Europe only)
```

**Key feature:** The frame follows coastlines, so it adapts to your map's exact geography.

---

## Frame Type: "land-frame" (NEW)

### What it looks like
- Rectangular frame outline, but only where it touches land
- The frame box stays at viewport edges (top, bottom, left, right)
- Frame segments only appear where boundary intersects with coastlines/countries
- Water sections of the frame boundary are invisible
- Professional yet geographic appearance

### Best for
- Editorial publications with geographic and formal requirements
- Maps where you want rectangular composition but to emphasize land
- Professional reports combining structure with geographic authenticity
- Academic and geographic publications
- When you want ocean areas to feel "open" but land areas "framed"

### Config
```javascript
frameType: "land-frame",
frameStrokeWidth: 1.5,
colors: {
  "frame-border": "#333333",  // Dark gray recommended
}
```

### Example appearance
```
╭────────────────────────────────╮
│ water   EUROPE        water    │
├────┐   LAND   ┌───────────┤   │  ← Frame segments only
│water│   LAND  │ water     │water│    where touching land
├────┘ LAND └───────────┤   │
│ water   LAND      water    │
╰────────────────────────────────╯
(frame box present, but segments only drawn where land touches it)
```

**Key feature:** Combines the rectangular composition of "full" with the geographic authenticity of "land" — frame appears as disconnected segments only where the boundary intersects land.

---

## Frame Type: "full"

### What it looks like
- Rectangular frame on all four sides
- Border surrounds the entire SVG viewport
- Creates a traditional "map in a frame" appearance
- Gives a formal, finished look

### Best for
- Published maps in books/magazines
- Formal presentations
- Traditional cartographic style
- When you want a complete, finished appearance
- Professional/academic contexts

### Config
```javascript
frameType: "full",
frameStrokeWidth: 1.5,
colors: {
  "frame-border": "#3d5165",
}
```

### Example appearance
```
╔═════════════════════════════════╗
║                                 ║
║    water   EUROPE    water      ║
║       [pie charts on map]       ║
║    water   water    water       ║
║                                 ║
╚═════════════════════════════════╝
(complete rectangular border)
```

**Key feature:** The frame is always a perfect rectangle, regardless of map contents.

---

## Choosing Your Frame Type

### Decision Matrix

| Use Case | Recommended | Reason |
|----------|-------------|--------|
| **Digital dashboard** | `"none"` | Minimal, modern look for web |
| **Editorial/magazine** | `"land"` or `"land-frame"` | Natural geographic framing or rectangular with land focus |
| **Print publication** | `"full"` or `"land-frame"` | Formal appearance, finished look |
| **Academic paper** | `"land-frame"` or `"full"` | Professional, polished look with geographic integrity |
| **Website hero** | `"none"` or `"land"` | Clean, modern appearance |
| **Social media** | `"none"` | Maximize visible content area |
| **Report cover** | `"full"` or `"land-frame"` | Formal, structured styling |
| **Interactive app** | `"none"` | Focus on data, reduce visual clutter |
| **Geographic atlas** | `"land"` or `"land-frame"` | Emphasize geographic boundaries |
| **Travel publication** | `"land-frame"` | Frame land while keeping water open |

---

## Styling Combinations

### Minimal Web (Clean & Modern)
```javascript
frameType: "none",
// No frame configuration needed
```

### Professional Editorial (Natural Border)
```javascript
frameType: "land",
frameStrokeWidth: 1.5,
colors: {
  "frame-border": "#333333",  // Dark gray
}
```

### Professional Editorial (Rectangular Border, Land Only - NEW)
```javascript
frameType: "land-frame",
frameStrokeWidth: 1.5,
colors: {
  "frame-border": "#333333",  // Dark gray
}
```

### Formal Publication (Classic Frame)
```javascript
frameType: "full",
frameStrokeWidth: 2.0,
colors: {
  "frame-border": "#000000",  // Black
}
```

### Subtle Elegance (Thin Land Border)
```javascript
frameType: "land",
frameStrokeWidth: 1.0,
colors: {
  "frame-border": "#999999",  // Medium gray
}
```

### Bold Statement (Thick Full Frame)
```javascript
frameType: "full",
frameStrokeWidth: 3.0,
colors: {
  "frame-border": "#2d4e7b",  // Deep blue
}
```

---

## Implementation Details

### "land" Frame Behavior
- **Dynamic:** Adapts based on which countries are displayed
- **Geographic:** Only frames actual land boundaries
- **Natural:** Follows coastlines exactly as defined in the data
- **Multi-part:** Can have multiple separate frames if islands/discontinuous regions exist
- **Resolution:** Uses TopoJSON mesh extraction for precision

### "full" Frame Behavior
- **Static:** Always covers entire SVG viewport
- **Rectangular:** Perfect rectangle on all sides
- **Simple:** Straightforward rectangular border element
- **Consistent:** Same size regardless of map contents

---

## Tips & Tricks

### For Editorial Maps
1. Use `"land"` frame type
2. Keep stroke width moderate (1.5-2.0)
3. Use a color close to your country borders
4. This creates a natural, professional look

### For Print
1. Use `"full"` frame type
2. Increase stroke width (2.0-3.0) for visibility
3. Use dark color (#000000 or #333333)
4. This creates a traditional, finished appearance

### For Digital/Web
1. Use `"none"` or `"land"` depending on style
2. Keep stroke width thin (1.0-1.5)
3. Use softer colors that match your palette
4. This keeps the design clean and modern

### Color Matching
- Use colors already in your palette
- Match country border color for seamless integration
- Use frame-border color to match the overall color scheme
- Light backgrounds: darker frame colors (gray, dark blue)
- Dark backgrounds: lighter frame colors (white, light gray)

---

## Responsive Behavior

All frame types scale properly with the viewport using SVG's built-in scaling. The `vector-effect: non-scaling-stroke` CSS property ensures the frame stroke width stays consistent even when the map scales.

---

## Browser Compatibility

All frame types work in modern browsers:
- Chrome/Chromium ✓
- Firefox ✓
- Safari ✓
- Edge ✓

The implementation uses standard D3, SVG, and CSS features with no external dependencies beyond what's already included.

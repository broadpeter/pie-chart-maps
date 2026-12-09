# Frame Feature - Complete Summary (Updated)

## Overview

Your maps now support **four frame border options**:

1. **`"none"`** (default) — No frame
2. **`"land"`** — Frame tracing all coastlines/boundaries  
3. **`"land-frame"`** — Rectangular frame **only where touching land** ✨ NEW
4. **`"full"`** — Complete rectangular frame

## The "land-frame" Feature (New!)

**What it does:**
- Creates a rectangular frame that stays at viewport edges (top, bottom, left, right)
- Only draws the frame border where it intersects with land/country boundaries
- Sections of the frame over water/ocean are invisible
- Result: Segmented rectangular frame with geographic integrity

**Perfect for:**
- Editorial maps needing both formal framing and geographic authenticity
- Professional publications with rectangular layouts
- Maps where you want to emphasize land while keeping ocean areas "open"
- Geographic publications combining structure with geographic focus

## Quick Start

### To use "land-frame":

Edit `config.js` (around line 66):
```javascript
frameType: "land-frame",
frameStrokeWidth: 1.5,
colors: {
  "frame-border": "#333333",  // Dark gray recommended
}
```

Reload your map → Rectangular frame appears only where touching land

## Frame Types Comparison

### "none"
- **Appearance:** No frame
- **Best for:** Web, digital, minimal
- **Config:** `frameType: "none"`

### "land"
- **Appearance:** Frame traces entire coastline perimeter
- **Best for:** Geographic focus, emphasizing land shape
- **Config:** `frameType: "land"`

### "land-frame" ✨ NEW
- **Appearance:** Rectangular frame only where intersecting with land
- **Best for:** Professional editorial combining rectangular composition with geographic focus
- **Config:** `frameType: "land-frame"`

### "full"
- **Appearance:** Complete rectangular frame on all sides
- **Best for:** Print, formal publications, traditional cartography
- **Config:** `frameType: "full"`

## Visual Comparison

```
"full" (complete rectangle)
╔═══════════════════════════════╗
║ Water   EUROPE    Water       ║  ← Frame everywhere
╚═══════════════════════════════╝

"land-frame" (rectangle, land-only) ✨ NEW
╭───────────────────────────────╮
│ Water   EUROPE    Water       │  ← Frame only where touching land
╰───────────────────────────────╯

"land" (coastline trace)
┌───────────────────────────────┐
│    water  ╭──────────────╮    │
│       ┌───┤ EUROPE LAND ├──┐  │  ← Frame follows all coastlines
│    water  │              │  water
│       └───┤              ├──┘  │
│    water  ╰──────────────╯     │
└───────────────────────────────┘

"none" (no frame)
┌───────────────────────────────┐
│    water   EUROPE    water     │  ← No frame
└───────────────────────────────┘
```

## Configuration

### Basic Setup
```javascript
const mapConfig = {
  // Choose your frame type
  frameType: "land-frame",    // "none", "land", "land-frame", or "full"
  
  // Adjust thickness
  frameStrokeWidth: 1.5,      // 1.0 (thin) to 3.0 (bold)
  
  // Customize color
  colors: {
    "frame-border": "#333333", // Any valid CSS color
  },
};
```

### Common Configurations

**Professional Editorial (Rectangular, Land-focused)**
```javascript
frameType: "land-frame",
frameStrokeWidth: 1.5,
colors: {
  "frame-border": "#333333",
}
```

**Geographic Focus (Coastline Trace)**
```javascript
frameType: "land",
frameStrokeWidth: 1.5,
colors: {
  "frame-border": "#333333",
}
```

**Formal Publication (Full Rectangle)**
```javascript
frameType: "full",
frameStrokeWidth: 2.0,
colors: {
  "frame-border": "#000000",
}
```

**Minimal/Web (No Frame)**
```javascript
frameType: "none"
```

## Implementation Details

### "land-frame" Technical Approach

1. **Define frame rectangle:** Viewport bounds (0,0 to 960,740)
2. **Extract land boundaries:** Create mesh of all displayed countries
3. **Apply clip-path:** Mask frame rectangle to only show where it intersects land
4. **Result:** Frame appears as disconnected segments only touching land areas

**Code:**
```javascript
// Get land mesh from displayed countries
const landMesh = topojson.mesh(world, {...});

// Create SVG clip-path from land mesh
// Apply clip-path to rectangular frame
// Result: Frame only visible where it touches land
```

## Applied To All Maps

Frame configuration works automatically on all three maps:
- ✅ **index.html** — Religion map (4 categories)
- ✅ **denominations.html** — Denomination map (6 categories)
- ✅ **treemap.html** — Treemap visualization

Edit `config.js` once → all maps update on reload

## Features

✅ Four frame type options  
✅ Configurable stroke width  
✅ Configurable frame color  
✅ Responsive scaling  
✅ Works on all modern browsers  
✅ No external dependencies  
✅ Configuration validation  

## Troubleshooting

**Frame doesn't appear?**
- Reload with Ctrl+Shift+R (hard refresh)
- Verify `frameType` is one of: `"none"`, `"land"`, `"land-frame"`, `"full"`
- Check browser console for error messages

**Frame looks wrong?**
- Verify `frameStrokeWidth` is a number (e.g., `1.5` not `"1.5"`)
- Verify frame color is valid CSS (e.g., `"#333333"`)
- Try different frame type to see the difference

**Land-frame showing in unexpected places?**
- This is the clip-path masking the frame to land areas
- Adjust thickness or color if visibility is an issue
- Try `"full"` or `"land"` for different effects

## Documentation Files

- **[LAND_FRAME_QUICK_START.md](LAND_FRAME_QUICK_START.md)** — Get started with "land-frame" in 60 seconds
- **[FRAME_LAND_FRAME_GUIDE.md](FRAME_LAND_FRAME_GUIDE.md)** — Complete "land-frame" documentation
- **[FRAME_CONFIGURATION.md](FRAME_CONFIGURATION.md)** — All frame configuration options
- **[FRAME_EXAMPLES.md](FRAME_EXAMPLES.md)** — Visual examples and use cases
- **[FRAME_DOCUMENTATION_INDEX.md](FRAME_DOCUMENTATION_INDEX.md)** — Navigation guide

## Next Steps

1. **Try it:** Edit `config.js`, set `frameType: "land-frame"`, reload
2. **Customize:** Adjust `frameStrokeWidth` and color to match your style
3. **Explore:** Try all four frame types to find your preferred style
4. **Document:** Consider capturing screenshots of your preferred frame type

## Tips

- 🎨 **Color matching:** Use colors that complement your palette
- 📏 **Thickness:** 1.5–2.0 is ideal for most publications
- 🔄 **Switch easily:** Change `frameType` to try different styles
- 📱 **Responsive:** Frames scale perfectly on all viewport sizes
- ✅ **Validation:** Invalid config shows clear error messages

---

**Ready?** Edit `config.js` and reload your map! 🗺️

# "land-frame" - Quick Start

## What It Does

Creates a **rectangular frame that only appears where it touches land**.

The frame stays at the edges of your map (top, bottom, left, right), but the border is only drawn where it intersects with coastlines and country boundaries.

## Try It Now

In `config.js`, find this line (around line 66):
```javascript
frameType: "land",  // or "none", "full"
```

Change it to:
```javascript
frameType: "land-frame",
```

Reload your map. You'll see a rectangular frame boundary that only has visible segments where the frame touches land—sections over water/ocean are invisible.

## Why Use It?

Perfect for maps that need:
- **Rectangular composition** (formal framing)
- **Geographic authenticity** (only frame the land)
- **Professional appearance** (editorial + formal)

## Visual Effect

**Before (frameType: "full")**
```
╔════════════════════════╗
║ Water   LAND   Water   ║  ← Frame everywhere
╚════════════════════════╝
```

**After (frameType: "land-frame")**
```
╭────────────────────────╮
│ Water   LAND   Water   │  ← Frame only where touching land
╰────────────────────────╯
```

## Customization

### Thickness
```javascript
frameStrokeWidth: 1.5,  // Default
frameStrokeWidth: 2.0,  // Thicker
frameStrokeWidth: 1.0,  // Thinner
```

### Color
```javascript
colors: {
  "frame-border": "#333333",  // Dark gray (recommended for land-frame)
  // or use any CSS color
}
```

## Complete Example

```javascript
frameType: "land-frame",
frameStrokeWidth: 1.5,
colors: {
  "frame-border": "#333333",
}
```

## All Frame Types

| Type | Effect | Best For |
|------|--------|----------|
| `"none"` | No frame | Web, minimal |
| `"land"` | Traces all coastlines | Geographic focus |
| **`"land-frame"`** | **Rectangular frame only where touching land** | **Professional editorial** |
| `"full"` | Complete rectangular frame | Print, formal |

## Tips

- ✅ Reload page after changing config (Ctrl+Shift+R)
- ✅ Works on all maps automatically
- ✅ Scales responsively
- ✅ Try different thicknesses and colors

## Need More Details?

See [FRAME_LAND_FRAME_GUIDE.md](FRAME_LAND_FRAME_GUIDE.md) for complete documentation.

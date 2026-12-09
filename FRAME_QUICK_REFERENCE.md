# Frame Configuration - Quick Reference

## Current Settings (in `config.js`)

```javascript
frameType: "none",
frameStrokeWidth: 1.5,
```

## Try It Out

### To add a frame around land only:
```javascript
frameType: "land",
frameStrokeWidth: 1.5,
```
Then reload your map. You'll see a border that traces the coastline and country edges.

### To add a full rectangular frame:
```javascript
frameType: "full",
frameStrokeWidth: 1.5,
```
Then reload your map. You'll see a rectangular border around the entire viewport.

### To remove the frame:
```javascript
frameType: "none",
```

## Adjust Frame Thickness

The frame border thickness is controlled by `frameStrokeWidth`:
- **Thinner:** `frameStrokeWidth: 1.0`
- **Standard:** `frameStrokeWidth: 1.5` (default)
- **Thicker:** `frameStrokeWidth: 2.0`
- **Very thick:** `frameStrokeWidth: 3.0`

## Adjust Frame Color

The frame uses the `"frame-border"` color. Change it in the colors section:

```javascript
colors: {
  "frame-border": "#3d5165",  // Current dark slate-blue
  
  // Try these alternatives:
  // "frame-border": "#666666",    // Medium gray
  // "frame-border": "#cccccc",    // Light gray
  // "frame-border": "#000000",    // Black
  // "frame-border": "#1a1a1a",    // Very dark
  // "frame-border": "#2d5aa8",    // Deep blue
}
```

## Applied To

All maps automatically use the same frame setting from `config.js`:
- ✓ index.html (Religion map)
- ✓ denominations.html (Denomination map)
- ✓ treemap.html (Treemap visualization)

Just edit `config.js` and reload any map to see the change.

## Examples

### Minimal design (no frame)
```javascript
frameType: "none"
```

### Editorial (land border only)
```javascript
frameType: "land",
frameStrokeWidth: 1.5,
colors: {
  "frame-border": "#333333",
}
```

### Publication (full frame)
```javascript
frameType: "full",
frameStrokeWidth: 2.0,
colors: {
  "frame-border": "#000000",
}
```

### Subtle (thin land border)
```javascript
frameType: "land",
frameStrokeWidth: 1.0,
colors: {
  "frame-border": "#aaaaaa",
}
```

## How They Look

### "none"
- No frame border
- Clean, minimal look
- Focuses on the data

### "land"
- Traces all coastlines and country boundaries
- Creates a natural perimeter around mapped regions
- Water/ocean background is not framed
- Professional, editorial appearance

### "full"
- Complete rectangular box around the entire map
- Traditional map frame style
- Good for publication and formal layouts
- Emphasizes the rectangular composition

## Technical Note

The `"land"` frame works by extracting the outer boundary of all displayed countries using D3 and TopoJSON mesh operations. It automatically includes all countries in `displayedNames` and excludes internal borders.

The `"full"` frame uses SVG rectangle elements sized to the viewport.

Both frame types use `vector-effect: non-scaling-stroke` to maintain consistent thickness across different zoom levels.

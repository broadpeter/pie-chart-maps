# Frame Feature - Quick Start

## 60 Second Start

Your maps now support **optional frame borders**. Here's how to use them:

### 1. Open `config.js`
Find this section around line 66:
```javascript
frameType: "none",
frameStrokeWidth: 1.5,
```

### 2. Try a Frame Type

**To add a land border (traces coastline):**
```javascript
frameType: "land",
```
Save → Reload map → See border around country boundaries

**To add a rectangular frame (formal style):**
```javascript
frameType: "full",
```
Save → Reload map → See rectangular border

**To remove frame (back to default):**
```javascript
frameType: "none",
```

### 3. That's It!

All three maps update with the same setting:
- index.html ✓
- denominations.html ✓
- treemap.html ✓

---

## Frame Types at a Glance

| Type | Appearance | Best For |
|------|-----------|----------|
| `"none"` | No frame | Web, minimal, modern |
| `"land"` | Border following coastlines | Editorial, geographic |
| `"full"` | Rectangular box frame | Print, formal, traditional |

---

## Customization (Optional)

### Make It Thicker
```javascript
frameStrokeWidth: 2.0,  // Was 1.5
```

### Change The Color
```javascript
colors: {
  "frame-border": "#000000",  // Black instead of blue-gray
}
```

### Complete Example
```javascript
frameType: "land",
frameStrokeWidth: 2.0,
colors: {
  "frame-border": "#333333",  // Dark gray
}
```

---

## Common Setups

### For Editorial/Magazine
```javascript
frameType: "land",
frameStrokeWidth: 1.5,
colors: {
  "frame-border": "#333333",
}
```

### For Print Publication
```javascript
frameType: "full",
frameStrokeWidth: 2.0,
colors: {
  "frame-border": "#000000",
}
```

### For Web Dashboard
```javascript
frameType: "none",
// (no frame configuration needed)
```

---

## Troubleshooting

**Frame doesn't appear after changing config?**
- Reload the page (Ctrl+Shift+R or Cmd+Shift+R for hard refresh)
- Check browser console for error messages

**Frame looks wrong?**
- Verify `frameType` is one of: `"none"`, `"land"`, `"full"`
- Verify `frameStrokeWidth` is a number (e.g., `1.5` not `"1.5"`)
- Verify frame color is valid CSS (e.g., `"#333333"` or `"rgb(0,0,0)"`)

**Colors don't match?**
- Use valid CSS colors: hex (#000000), rgb (rgb(0,0,0)), or named colors
- Check for typos in hex codes (must be 6 digits after #)

---

## Need More?

- **Full Configuration Guide:** See `FRAME_CONFIGURATION.md`
- **Visual Examples:** See `FRAME_EXAMPLES.md`
- **Config Presets:** See `FRAME_CONFIG_PRESETS.js`

---

## Key Points

✅ All three maps use the same `config.js`  
✅ Change once, all maps update  
✅ No page reload needed if you hard-refresh (Ctrl+Shift+R)  
✅ Works in all modern browsers  
✅ No external dependencies  
✅ Fully responsive  

**Pick a frame type and reload — that's all you need!**

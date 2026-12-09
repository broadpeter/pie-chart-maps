# Frame Feature Documentation Index

## 📚 Complete Frame Border Documentation

Your maps now support configurable frame borders. Here's where to find information:

---

## 🚀 Start Here

### **[FRAME_QUICK_START.md](FRAME_QUICK_START.md)**
**⏱️ 60 seconds to understand and use frames**
- How to enable/disable frames
- Three frame types explained
- Common configurations
- Troubleshooting

👉 **Start here if you just want to use the feature**

---

## 📖 Guides

### **[FRAME_CONFIGURATION.md](FRAME_CONFIGURATION.md)**
**Complete configuration guide**
- Overview of all options
- Detailed setup instructions
- Customization options
- Technical implementation details
- Configuration validation
- Browser support

👉 **Read this for complete configuration details**

---

### **[FRAME_EXAMPLES.md](FRAME_EXAMPLES.md)**
**Visual examples and use cases**
- What each frame type looks like
- When to use each type
- Decision matrix for choosing
- Styling combinations
- Responsive behavior
- Tips & tricks

👉 **Read this to decide which frame type works for you**

---

### **[FRAME_QUICK_REFERENCE.md](FRAME_QUICK_REFERENCE.md)**
**Quick reference card**
- Current settings
- How to try each type
- Thickness adjustment
- Color adjustment
- Example configurations

👉 **Keep this handy as a reference while editing config.js**

---

## 🔧 Technical Reference

### **[FRAME_FEATURE_SUMMARY.md](FRAME_FEATURE_SUMMARY.md)**
**Complete implementation summary**
- Feature overview
- Configuration structure
- Technical details
- Implementation files
- Validation rules
- Verification checklist

👉 **Read this if you need technical implementation details**

---

## ⚙️ Configuration Presets

### **[FRAME_CONFIG_PRESETS.js](FRAME_CONFIG_PRESETS.js)**
**Ready-to-use configuration snippets**
- 10 preset frame configurations
- Copy-and-paste ready
- Includes all styling options
- Color recommendations
- Stroke width guidance

👉 **Copy from this file to quickly try different frame styles**

---

## 📊 Frame Types Summary

| **Type** | **Appearance** | **Best For** | **Config** |
|----------|---------------|-------------|-----------|
| `"none"` | No frame | Web, minimal | `frameType: "none"` |
| `"land"` | Coastline border | Editorial, geographic | `frameType: "land"` |
| `"full"` | Rectangular box | Print, formal | `frameType: "full"` |

---

## 🎯 Find What You Need

### I want to...

**...quickly enable a frame**
→ See [FRAME_QUICK_START.md](FRAME_QUICK_START.md)

**...understand all options**
→ See [FRAME_CONFIGURATION.md](FRAME_CONFIGURATION.md)

**...choose the right frame type**
→ See [FRAME_EXAMPLES.md](FRAME_EXAMPLES.md)

**...find preset configurations**
→ See [FRAME_CONFIG_PRESETS.js](FRAME_CONFIG_PRESETS.js)

**...understand implementation**
→ See [FRAME_FEATURE_SUMMARY.md](FRAME_FEATURE_SUMMARY.md)

**...keep a quick reference**
→ See [FRAME_QUICK_REFERENCE.md](FRAME_QUICK_REFERENCE.md)

---

## ⚡ Quick Config Examples

**Minimal (no frame):**
```javascript
frameType: "none"
```

**Editorial (land border):**
```javascript
frameType: "land",
frameStrokeWidth: 1.5,
colors: { "frame-border": "#333333" }
```

**Formal (full frame):**
```javascript
frameType: "full",
frameStrokeWidth: 2.0,
colors: { "frame-border": "#000000" }
```

---

## 📝 How Frame Settings Work

1. **Edit** `config.js`
2. **Set** `frameType` to `"none"`, `"land"`, or `"full"`
3. **Adjust** `frameStrokeWidth` (thickness)
4. **Customize** `colors["frame-border"]` (color)
5. **Reload** the map in browser
6. **See** the frame update on all three maps

---

## 🗂️ Files Modified

- ✅ **config.js** — Frame configuration options added
- ✅ **script.js** — Frame rendering logic + validation
- ✅ **style.css** — Frame styling rules

---

## 📋 Documentation Files

All documentation is in this repository root:

```
FRAME_DOCUMENTATION_INDEX.md      ← You are here
FRAME_QUICK_START.md              ← 60 seconds to get started
FRAME_CONFIGURATION.md            ← Complete guide
FRAME_EXAMPLES.md                 ← Visual examples
FRAME_QUICK_REFERENCE.md          ← Quick reference card
FRAME_FEATURE_SUMMARY.md          ← Technical summary
FRAME_CONFIG_PRESETS.js           ← Ready-to-use configs
```

---

## ✅ Feature Checklist

- ✅ Three frame type options (none, land, full)
- ✅ Configurable stroke width
- ✅ Configurable frame color
- ✅ Applied to all maps (index, denominations, treemap)
- ✅ Configuration validation
- ✅ CSS styling
- ✅ Responsive scaling
- ✅ Complete documentation
- ✅ Preset configurations
- ✅ No external dependencies

---

## 🌐 Applied To

Frame configuration applies to all maps:
- ✅ **index.html** — Religion map (4 categories)
- ✅ **denominations.html** — Denomination map (6 categories)
- ✅ **treemap.html** — Treemap visualization

All maps read from the same `config.js` file.

---

## 💡 Tips

- **One config file:** Change `config.js` once, all maps update
- **No dependencies:** Uses standard D3, SVG, CSS
- **Responsive:** Scales properly on all viewport sizes
- **Validated:** Invalid config shows clear error messages
- **Reversible:** Switch between frame types anytime
- **Customizable:** Full control over thickness and color

---

## 🔗 Navigate

- **Quick Start** → [FRAME_QUICK_START.md](FRAME_QUICK_START.md) (60 seconds)
- **Full Guide** → [FRAME_CONFIGURATION.md](FRAME_CONFIGURATION.md)
- **Examples** → [FRAME_EXAMPLES.md](FRAME_EXAMPLES.md)
- **Presets** → [FRAME_CONFIG_PRESETS.js](FRAME_CONFIG_PRESETS.js)
- **Technical** → [FRAME_FEATURE_SUMMARY.md](FRAME_FEATURE_SUMMARY.md)
- **Reference** → [FRAME_QUICK_REFERENCE.md](FRAME_QUICK_REFERENCE.md)

---

## 📞 Support

**Configuration errors?**
- Check browser console for validation messages
- Verify `frameType` value is correct
- Verify `frameStrokeWidth` is a number
- Verify color is valid CSS

**Visual issues?**
- Reload page with Ctrl+Shift+R (or Cmd+Shift+R)
- Check that config.js was saved
- Verify frame type against valid values

All configuration is centralized in `config.js` for easy troubleshooting.

---

## 🎓 Learning Path

1. **5 min:** Read [FRAME_QUICK_START.md](FRAME_QUICK_START.md)
2. **10 min:** Try the examples in [FRAME_EXAMPLES.md](FRAME_EXAMPLES.md)
3. **5 min:** Copy a preset from [FRAME_CONFIG_PRESETS.js](FRAME_CONFIG_PRESETS.js)
4. **∞:** Customize with [FRAME_QUICK_REFERENCE.md](FRAME_QUICK_REFERENCE.md)

---

**Ready to get started?** → Go to [FRAME_QUICK_START.md](FRAME_QUICK_START.md)

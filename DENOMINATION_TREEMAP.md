# Denomination Treemap Variant

## Overview
Created a new treemap visualization of European religious denominations (`denominations-treemap.html`) alongside the existing pie chart version (`denominations.html`).

## Features

### Treemap Representation
- **Country Squares**: Each country is a square sized by total population (from data.csv)
- **Religious Rectangles**: Within each treemap square, rectangles represent the six denominations
- **Proportional Sizing**: Rectangle area is proportional to each denomination's percentage share
- **Color Coding**: Each denomination uses its own color (Catholic, Protestant, Orthodox, Muslim, Other, Unaffiliated)

### Data Sources
- **Population**: data.csv (same as pie charts)
- **Religious Percentages**: data2.csv (same six categories: Catholic, Protestant, Orthodox, Muslim, Other, Unaffiliated)
- **Geography**: Natural Earth boundaries via World Atlas

### Interaction
- **Click-to-Show**: Click any treemap to display the country's religious breakdown
- **Click-to-Toggle**: Click the same country again to dismiss
- **Click-Outside**: Click anywhere outside the map or tooltip to close
- **Escape Key**: Press Escape to dismiss the tooltip
- **Hover** (Desktop only): Hovering still works when no tooltip is pinned by clicking

### Tooltip Display
- Shows all six denomination percentages ranked largest-first
- Displays percentage bars scaled to the largest group
- Shows country name and category breakdown
- Same styling as the pie chart tooltip

## Technical Implementation

### Trigger Mechanism
The script uses the `data-chart` attribute on the SVG element to determine chart type:
- `data-chart="treemap"` → renders treemaps
- Absence of attribute or other value → renders pie charts

### File Structure
- **HTML**: `denominations-treemap.html` - New HTML file with `data-chart="treemap"` on the SVG
- **JavaScript**: `script.js` - Checks `isTreemap` variable (line 211)
- **Styling**: `style.css` - Existing styles apply to both formats
- **Configuration**: Uses `denominations.js` for color settings and `config.js` for general settings

### Browser Support
Works on all modern browsers:
- **Desktop**: Chrome, Firefox, Safari, Edge
- **Mobile**: iOS Safari, Chrome Mobile, Firefox Mobile, Samsung Internet
- **Interaction**: Full click and keyboard support

## Comparison: Pies vs. Treemaps

| Aspect | Pie Charts | Treemaps |
|--------|-----------|----------|
| Strength | Shows proportions at a glance | Better for comparing multiple values and precise sizing |
| Space Use | Circular, requires more space | Rectangular, efficient packing |
| Small Values | Hard to see small slices | Easier to distinguish all values |
| Animation | Smooth transitions | Rectangular animations |
| Familiarity | Well-known format | Less familiar to general audiences |

## Viewing

### Stacked comparison page

Open [comparison.html](comparison.html) to view the original four-category pie map
above the six-category denomination treemap. Each repeats the existing responsive
header, legend, map, and notes layout, with independent tooltips.
The existing standalone pages remain available.

The shared renderer initializes each `data-map-section` separately, using unique
tooltip and clip-path IDs and event namespaces. `denominations.js` supplies
`denominationColors` without changing the original pie map's palette.

### Live URLs
- **Pie Chart Version**: http://localhost:8765/denominations.html
- **Treemap Version**: http://localhost:8765/denominations-treemap.html
- **Gallery Entry**: See image #56 in europe-map-iterations/gallery.html

### Cross-Links
- Both pages link to each other in their footer notes
- Original four-category pie map link included in both

## Files Modified/Created

1. **Created**: `denominations-treemap.html` - New HTML page with treemap variant
2. **Updated**: `europe-map-iterations/gallery.html` - Added screenshot and description (stage 56)
3. **Created**: `europe-map-iterations/images/56-denomination-treemap.png` - Screenshot

## Configuration

The treemap rendering works out-of-the-box with existing configuration:
- Colors defined in `denominations.js` apply automatically
- Tooltip styling from `config.js` applies to treemap tooltips
- Population-based sizing uses existing `maxPieRadius` logic (adapted for treemap side length)

## Notes

- The treemap side length is calculated as `Math.sqrt(Math.PI) * radius(country.population)` to match the circle area
- Treemaps don't show country abbreviation labels (SVG text overlay was designed for circular charts)
- Hover behavior differs from pies: treemaps don't have a raisable outline effect since they're already rectangular
- All six denominations are always visible in the legend, even if a country has 0% for any category

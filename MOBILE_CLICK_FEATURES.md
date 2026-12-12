# Mobile Click-to-Show Tooltips

## Summary
Added click-triggered tooltip functionality for mobile devices while maintaining hover behavior on desktop.

## Features Implemented

### 1. Click-to-Show
- **Behavior**: Click any pie chart or country to show its tooltip
- **Mobile-friendly**: Works great on touch devices where hover isn't available
- **Desktop-friendly**: Coexists with hover tooltips for desktop users

### 2. Click-to-Dismiss (Toggle)
- **Behavior**: Click the same country's pie chart again to hide its tooltip
- **State Management**: The tooltip remains "sticky" once clicked, ignoring hover events until dismissed

### 3. Click-Outside-to-Dismiss
- **Behavior**: Click anywhere outside the map or tooltip to close the active tooltip
- **Convenience**: Easy way to dismiss without having to click the same country twice

### 4. Escape Key Support
- **Behavior**: Press the Escape key to immediately dismiss any active tooltip
- **Keyboard Navigation**: Supports accessible keyboard control

### 5. Hover Behavior (Desktop)
- **Maintained**: Hover-to-show still works when no tooltip is currently "pinned" by a click
- **Non-intrusive**: Clicking to pin a tooltip doesn't interfere with general hover functionality

## Technical Implementation

The implementation adds:
- A `clickableTooltipActive` state flag to track when a tooltip is "pinned" by user click
- Click event handler on the map that:
  - Shows tooltip for the clicked country
  - Toggles (hides) tooltip if the same country is clicked again
  - Stops propagation to prevent bubbling
- Body-level click handler to dismiss tooltip when clicking outside
- Modified hover behavior to respect the "pinned" state
- Keyboard handler for Escape key dismissal

## Browser Compatibility
Works on all modern browsers:
- Desktop: Chrome, Firefox, Safari, Edge (hover + click)
- Mobile: iOS Safari, Chrome Mobile, Firefox Mobile, Samsung Internet (click only)
- Keyboard navigation: All devices with keyboard support

## Files Modified
- `script.js`: Added click event handlers and state management

## Notes
- Both hover and click-pinned tooltips automatically hide on window scroll, window resize, or map-container scroll, so they cannot remain detached from the map.
- Both `index.html` (Religion map) and `denominations.html` (Denomination map) support this feature
- Configuration for tooltip appearance (position, size, colors) remains in `config.js` and `denominations.js`

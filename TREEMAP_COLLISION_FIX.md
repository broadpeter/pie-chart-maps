# Treemap Collision Detection Fix

## Problem
The treemap collision detection circles were rendering correctly, but the actual treemaps were not being positioned according to the collision simulation results. This caused the collision circles to appear in the correct positions (after force-directed simulation) while the treemaps remained at their original centroid positions, creating a visual mismatch.

## Solution
Fixed the collision simulation logic in `script.js` to properly synchronize the treemap positions with the collision simulation results:

### Changes Made

1. **Fixed position synchronization** (script.js, lines 357-359):
   - Previously: Updated collision nodes' `.center` property but didn't sync back to the `populations` array
   - Now: Explicitly update each country's `.center` in the `populations` array with the adjusted coordinates from the collision simulation
   
2. **Optimized simulation parameters** (script.js, lines 337-355):
   - minGap: 8 pixels (balanced spacing)
   - Force strength (x/y): 0.25 (moderate anchoring to original positions)
   - Velocity decay: 0.35 (smooth damping)
   - Alpha decay: 0.018 (gradual force reduction)
   - Iterations: 1000 (sufficient for convergence)

### Key Code Changes

```javascript
// Update populations array with new positions from collision simulation
simulationNodes.forEach((node, index) => {
  populations[index].center = [node.x, node.y];
});
```

This ensures that when the transform is applied to `countryCharts`, it uses the adjusted positions from the collision simulation rather than the original centroid positions.

## Result
Treemaps now appear inside their collision boundaries with proper spacing. The collision detection creates subtle gaps between adjacent treemaps in dense regions like central Europe, reducing visual overlap while maintaining geographic fidelity. The layout stays close to the original geographic positions while resolving overlaps.

## Configuration
- **config.js**: `showDebugCollisionCircles: false` (can be set to `true` to visualize collision boundaries)
- **script.js**: Collision simulation parameters are tuned for a balanced layout

## Testing
Verified on the treemap page (denominations-treemap.html) with screenshots showing:
1. Debug circles enabled: Treemaps correctly positioned within collision boundaries
2. Debug circles disabled: Clean visualization with subtle spacing between treemaps

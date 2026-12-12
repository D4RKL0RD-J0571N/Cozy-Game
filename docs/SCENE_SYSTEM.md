# Meadowloom — Cutaway Scene & Rendering System

## 1. Room Coordinate Space

Every room uses a canonical `1200 × 680` cutaway coordinate space (`src/engine/SceneRenderer.ts`):
- **Wall Zone**: `y = 18..422` (customizable wainscoting, stripes, botanical wallpaper, or kitchen tiles).
- **Walkable Floor Plane**: `y = 422..618` (oak planks, cream checker, terracotta, or walnut herringbone).
- **Responsive Camera Projection**: `computeViewportTransform()` dynamically scales and centers the cutaway dollhouse box inside any viewport via `ResizeObserver` and converts pointer inputs through `screenToWorld()` / `worldToScreen()`.

## 2. Explicit Depth Sorting Pass

Each frame renders strictly in six ordered layers:
1. Warm studio surround & wooden dollhouse cutaway casing.
2. Wall-mounted items (`placementLayer === 'wall'`, e.g., arched window, botanical frame).
3. Floor decor (`placementLayer === 'floor_decor'`, e.g., braided rugs).
4. **Y-Sorted Entity Pass**: All floor furniture, handheld props, and characters sorted by `y + config.layerBias` (dragged objects receive temporary foreground lift).
5. Time-of-day atmospheric wash (morning sunlight shafts with drifting dust motes, golden afternoon warmth, gentle twilight tint contrasting lit floor lamps).
6. Zero-GC pooled particle ring buffer (`SceneParticlePool`, 72 pre-allocated slots for hearts, sparkles, water droplets, and sleepy Zzz).

## 3. Placement & Navigation Rules

- `clampObjectPlacement()` keeps wall objects on the upper wall plane, rugs safely inside the floor band, and floor furniture within room walls.
- `clampCharacterPosition()` keeps walking paths strictly inside the walkable floor corridor (`[54..width-54]`, `[floorTopY+18..floorBottomY-10]`).
- Hit-testing (`hitTestCharacter`, `hitTestObject`) checks front-most entities first using live `AnchorOverride` dimensions.

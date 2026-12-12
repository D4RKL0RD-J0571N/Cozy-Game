# Meadowloom — Art Direction Exploration & Visual Specification

## 1. Exploration of Five Competing Visual Directions

Before locking Meadowloom's aesthetic, five original 2D illustration directions were evaluated across a full slice test (character, room, chair, plant, garment, food, UI panel, and icons).

### Direction A — Sunlit Storybook Gouache & Warm Cocoa Ink (**SELECTED**)
1. **Visual Description**: Hand-painted matte gouache fills framed by consistent warm cocoa ink outlines (`#3B2B23`), inspired by contemporary European picture books and handcrafted wooden dollhouses.
2. **Color Palette**: Sunlit parchment (`#FAF6EE`), meadow sage (`#6C8B67`), clay terracotta (`#C86D51`), warm honey (`#D99B43`), cornflower slate (`#557699`), walnut (`#6B4E3D`).
3. **Character Proportions**: 1:3.5 head-to-body cozy storybook ratio with 3 modular silhouettes (`Classic`, `Tall Willow`, `Compact Sprout`).
4. **Facial Expression Style**: Expressive dot/almond eyes with tiny sunlit catchlights, soft rosy cheek blush, clean ink mouths.
5. **Outline Treatment**: Unified warm cocoa ink (`#3B2B23`, never pure `#000000`), `2.5px` exterior silhouette, `1.5px` interior seams.
6. **Shading Treatment**: Soft top-left morning key light (`-35°`), subtle warm contact shadows on floor, zero airbrush gradients.
7. **Texture Treatment**: Matte cotton paper warmth with restrained grain so assets stay clean when scaled.
8. **Object Design Language**: Softly rounded timber corners, tactile quilted cushions, readable silhouettes at both room zoom and thumbnail scale.
9. **Interior Design Language**: Framed wooden dollhouse cutaway shell, wainscoting, woven rugs, arched garden windows.
10. **UI Compatibility**: Excellent — translates directly into handcrafted walnut plaques, stitched parchment panels, and nine-slice cards.
11. **Asset Production Difficulty**: Moderate; very repeatable in Google Flow once anchored to Master References.
12. **Suitability for Character Layering**: High — clean ink boundaries prevent adjacent layers from muddying into each other.
13. **Suitability for Animation**: High — crisp limb silhouettes read cleanly during walk cycles, waving, and sitting.
14. **Visual Inconsistency Risk Across 500+ Assets**: Low — unified ink color, flat-matte value range, and locked lighting direction keep batches cohesive.

### Direction B — Cut-Paper Diorama & Pressed Linen
- **Summary**: Layered cardstock cutouts with drop shadows between depth planes.
- **Evaluation**: Charming for static interiors, but cast paper shadows between modular character clothing layers create visual artifacts during limb rotation and high production friction for 500+ wearable assets.

### Direction C — Soft Colored Pencil & Cream Sketchbook
- **Summary**: Visible wax-pencil hatch strokes on heavy cream tooth paper.
- **Evaluation**: Expressive for single illustrations, but inconsistent pencil grain density across separately generated Flow batches causes mismatched objects to clash inside the same room.

### Direction D — Lineless Editorial Gouache (Geometric Flat)
- **Summary**: Clean matte gouache shapes with zero outlines, relying solely on value/hue contrast.
- **Evaluation**: Risk of silhouette bleed when cream teacups sit on cream tables or characters wear colors similar to wallpaper; fails dollhouse readability in densely decorated player rooms.

### Direction E — Watercolor Wash & Dip-Pen Ink
- **Summary**: Translucent pigment blooms and organic bleed edges.
- **Evaluation**: Semi-transparent pigment fringes break clean alpha cutouts, complicate nine-slice edge tiling, and clash when overlapping interactive sprites.

---

## 2. Finalized Visual Specification (Direction A: Sunlit Storybook Gouache)

- **Master Palette**:
  - Neutral Canvas: `#FAF6EE` (Parchment), `#F2E8D5` (Warm Cream), `#EFE5D3` (Linen)
  - Primary Ink: `#3B2B23` (Warm Cocoa Ink — used for ALL outlines & primary text)
  - Structural Wood: `#6B4E3D` (Walnut), `#B88456` (Honey Oak), `#5B3E2E` (Casing)
  - Cozy Accents: `#6C8B67` (Meadow Sage), `#C86D51` (Clay Terracotta), `#D99B43` (Warm Honey), `#557699` (Cornflower Slate), `#8C667E` (Mulberry)
- **Perspective Rules**: Flat side-elevation / subtle 2.5D cutaway room (horizontal floor strip from `y=422` to `y=618` on a `1200×680` canonical room canvas). No harsh vanishing-point distortion so furniture can be placed freely anywhere along the wall or floor.
- **Scale & Resolution**:
  - Canonical Room Coordinates: `1200 × 680` world units.
  - Standard Character Height: `~132` world units (`512 × 768` PNG export at 2x–4x authoring resolution).
  - Transparent PNG (`RGBA`) with `16px` safety padding for all standalone sprites.
- **Anchor Conventions**:
  - Characters: Origin `(0, 0)` at center of feet (`anchorX: 0.5, anchorY: 1.0`).
  - Floor Furniture: Origin `(0, 0)` at bottom-center footprint (`anchorX: 0.5, anchorY: 0.88–0.94`) for accurate Y-depth sorting.
  - Wall & Floor-Decor Items: Origin at geometric center (`anchorX: 0.5, anchorY: 0.5`).
- **Naming Convention**: `<category>_<subkind>_<descriptor>_<variantIndex>.png` (e.g., `furniture_sofa_linen_01.png`, `clothing_top_sweater_01.png`).

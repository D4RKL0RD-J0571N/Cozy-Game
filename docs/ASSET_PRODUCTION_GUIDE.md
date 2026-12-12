# Meadowloom — Asset Production Guide & Nine-Slice UI Specification

## 1. End-to-End Google Flow Production Pipeline

Google Flow (Nano Banana 3) is used strictly as an **offline external art-production studio**. Runtime gameplay never calls Flow APIs.

```
Art Direction Spec
  → Batch 01 Master Style References (attach to every subsequent prompt!)
    → Batch Asset Generation (up to 24 distinct standalone images per Flow run)
      → Visual Inspection & Rejection of Merged/Text-Polluted Outputs
        → Deterministic Post-Processing (background matte keying, 16px pad, anchor crop, resize)
          → Copy PNGs to /public/assets/<category>/<stable_filename>.png
            → Register in src/domain/assetRegistry.ts & bind to src/domain/definitions.ts
              → Audit in Developer Workbench (Assets & 9-Slice tab + Anchor Editor)
```

## 2. Background, Transparency & Post-Processing Rules

1. **Never assume Flow emits clean alpha transparency automatically.** Request a **solid, uniform pure-white (`#FFFFFF`) or chroma-key matte background** with zero cast background shadows outside the object silhouette.
2. Run deterministic matte removal + `1px` edge choke in post-processing (ImageMagick / Python Pillow script) so `#3B2B23` cocoa outlines remain crisp with zero white fringing.
3. Trim to tight bounding box + `16px` uniform transparent safety margin, then pad bottom edge so the object's ground contact point aligns to its declared `anchorY`.
4. Preserve raw original Flow exports in an external archive folder before normalization.

## 3. Directory & Naming Conventions

- `/public/assets/characters/bodies/<body_id>_<view>_01.png`
- `/public/assets/characters/hair/<hair_id>_<front|rear>_01.png`
- `/public/assets/characters/clothing/clothing_<slot>_<visualKind>_01.png`
- `/public/assets/objects/<category>/<object_id>_01.png`
- `/public/assets/ui/nineslice/ui_nineslice_<family_id>_01.png`
- `/public/assets/pets/<pet_id>_<pose>_01.png`
- `/public/assets/fx/fx_<effect>_01.png`

---

## 4. Nine-Slice UI Technical Specification (6 Visual Families)

Every UI surface is specified in `src/domain/nineSlice.ts` and validated live inside the **Developer Workbench → Assets & 9-Slice** tab. React handles interaction & accessibility; nine-slice assets supply only framing.

| Family ID | Source Size | Slices (T / R / B / L) | Edge Mode | Corner Ornament | Min Size | Target Components |
| --- | --- | --- | --- | --- | --- | --- |
| `warm_illustrated` | `192 × 192` | `28 / 28 / 28 / 28` | Stretch | Yes (clay studs) | `96 × 72` | Main Dialogs, Character Studio, Room Drawers |
| `soft_rounded` | `128 × 128` | `20 / 20 / 20 / 20` | Stretch | No | `72 × 44` | Perimeter HUD Docks, Action Popovers, Tooltips |
| `handcrafted_wood` | `192 × 128` | `24 / 24 / 24 / 24` | Tile | Yes (brass pins) | `120 × 56` | Title Plaque, Room Headers, Primary CTA Frames |
| `pressed_paper` | `128 × 128` | `18 / 18 / 18 / 18` | Stretch | No | `64 × 64` | Inventory Slots, Furniture Cards, Portraits |
| `neutral_utility` | `128 × 128` | `14 / 14 / 14 / 14` | Stretch | No | `80 × 40` | Developer Workbench, Schema Inspectors, Logs |
| `decorative_modal` | `256 × 256` | `36 / 36 / 36 / 36` | Stretch | Yes (gold corner pips) | `220 × 140` | Worlds Manager, Pause Overlay, Story Prompts |

### Mandatory Nine-Slice Generation Rules
- Corners must remain visually crisp and strictly inside the corner border quadrant.
- Straight horizontal/vertical edges must be clean and uniform so stretching/tiling shows zero seams.
- Center fill must be flat or ultra-subtle uniform tone—never place emblems, text, close buttons, or drop shadows inside the center stretch region.
- Produce separate state files (`_normal`, `_hover`, `_pressed`, `_selected`, `_disabled`) for interactive buttons/tabs.

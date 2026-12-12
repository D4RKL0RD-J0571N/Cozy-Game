# Meadowloom — Modular Character System

## 1. 12-Layer Compositional Stack (`src/engine/drawCharacter.ts`)

Characters are never flattened static portraits. Every resident is composed dynamically from reusable definitions (`src/domain/definitions.ts`) and player configurations (`CharacterAppearanceConfig`):

1. Ground Contact Shadow (feet origin `(0, 0)`)
2. Rear Hair Layer (`hair.hasRearLayer` for wavy, bob, curls, buns, side braid)
3. Back Arm & Sleeve
4. Body Silhouette (`body_standard`, `body_tall`, `body_cozy`) + Skin Tone
5. Legs
6. Front Arm & Sleeve
7. Shoes (`flats`, `sneakers`, `slippers`)
8. Main Clothing (Bottoms: trousers/jeans/shorts/pleated skirt + Tops: cardigan/tunic/apron/Breton tee/hoodie/vest)
9. Neck, Head Shape (`oval`, `round`, `soft_square`) & Expressive Face (eye shape, eye color, blinking, eyebrows, nose, mouth style, rosy blush)
10. Front Hair Layer (bangs / crop / curly fringe)
11. Front Accessories (`glasses`, `beret`, `scarf`, `bow`)
12. Held Objects attached to hand anchor (`teacup`, `storybook`, `cookie`, `watering can`)

## 2. Compatibility Validation (`src/domain/validation.ts`)

`validateCharacterAppearance()` verifies before saving or previewing that:
- `bodyId` exists in `BODY_DEF_MAP`.
- `hairId` supports the selected `headShape` (`compatibleHeads`).
- Every equipped clothing/accessory item matches its slot (`top`, `bottom`, `shoes`, `accessory`) and supports the selected `bodyId` (`compatibleBodies`).

## 3. Animation States & Distance-Synced Gait

- Walk stride & vertical bounce are computed directly from accumulated `walkDistance`, preventing foot-skating when characters stop or accelerate.
- Natural blinking runs per-character on a gently offset cycle (`~4.4s`), while `sleep` and `sleepy` expressions hold restful closed arcs.
- Preview canvases (`CharacterPreviewCanvas.tsx`) invoke the exact same `drawCharacter()` renderer used in the live room.

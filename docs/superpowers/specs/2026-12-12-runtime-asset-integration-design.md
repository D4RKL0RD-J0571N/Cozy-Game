# Meadowloom Runtime Asset Integration Design

**Date:** 2026-12-12
**Status:** User-approved design; awaiting spec review and user review before planning.

## Goal

Make the ingested Flow art available to Meadowloom’s live Canvas 2D game while retaining the current procedural renderer whenever an image is unavailable or incompatible. Correct the 24 intended source-to-definition mappings so existing body, hair, clothing, and five nine-slice definitions resolve to their Flow images.

## Project context

Meadowloom deliberately uses a custom Canvas 2D engine rather than Phaser. `src/engine/SceneRenderer.ts` owns the room frame, `drawCharacter.ts` composes resident layers, and `drawObjects.ts` renders furniture and props. React previews reuse `drawCharacter()`. `NineSlicePanel.tsx` currently paints panels from CSS colors and borders. The asset registry contains file paths, but these renderers do not load or draw those images. The Phase 4 roadmap calls for an asynchronous `ImageBitmap` loader with procedural fallbacks.

The current added manifest does not correctly bind the intended 24 definitions: hash-bearing source names were compared against stems without their hash and role suffixes. Correct the manifest IDs by explicit source filename mapping, not inferred filename truncation. The mappings cover 3 body-front IDs, 11 hair IDs, 5 clothing IDs (jeans, shorts, flats, sneakers, slippers), and 5 nine-slice IDs.

## Approaches considered

1. **Recommended: shared asynchronous bitmap cache with per-renderer fallback.** Preload registry images outside the frame loop, draw cached bitmaps from the Canvas 2D renderers, and keep procedural rendering active until a bitmap is ready or if it cannot load. Use the same cache for React previews and the live scene.
2. **Load and convert every asset synchronously in each renderer.** This duplicates work, risks blocking frames, and makes cleanup and fallback behavior inconsistent.
3. **Replace the current renderer wholesale with image-only rendering.** This would remove color customization and procedural animation where the artwork is not a compatible layer, and would make missing images visibly break the game.

## Design

### Asset mapping

- Fix the 24 intended IDs in `scripts/organize-assets-extra.json`; retain source filenames as the manifest keys.
- Keep reference/master images and the exact duplicate mailbox record out of runtime image preloading.
- Keep all other unbound assets registered and categorized; adding them as player-placeable content is a separate follow-up design.

### Loader and rendering flow

- Add a small engine-owned `AssetImageStore` in `src/engine/assetStore.ts`, keyed by stable asset ID and backed by `ASSET_REGISTRY` paths. A single module-scoped instance is shared by the scene renderer and React previews.
- Provide `preloadAssetIds(ids)`, `getBitmap(assetId)`, and `dispose()` APIs. Cache in-flight promises, successful decodes, and failures so repeated requests do not duplicate work or retry a broken path every frame. The root `App` effect owns the module-scoped store and calls `dispose()` from its cleanup on unmount; disposal closes each cached `ImageBitmap` once.
- Add `collectSceneAssetIds(world, activeRoomId)` to collect body, hair, clothing, and object IDs from the active room’s character/object definitions. The App effect preloads that set when the active room or its contents change. Character preview requests the selected character’s IDs through the same store. Loading never blocks input or simulation.
- Keep the frame renderers synchronous: when a compatible bitmap is ready, draw it; otherwise execute the current procedural drawing path.
- Wire asset lookup into `drawCharacter.ts` and `drawObjects.ts` using existing definition `assetId` values. Keep the visual appearance/configuration paths (tint, pose, open/lit states, flipping, selection and debug overlays) functioning. Where supplied artwork cannot represent a dynamic state or does not fit its layer, use the procedural branch for that state.
- Update `NineSlicePanel.tsx` to render the family artwork with CSS `border-image`. Resolve its URL by the family `assetId`; derive top/bottom slice percentages from the matching border values divided by `sourceHeight`, and left/right percentages from the matching border values divided by `sourceWidth`, set CSS border-image width from the declared border values, map `stretch` to `border-image-repeat: stretch` and `tile` to `round`, and retain the current palette CSS until the image has loaded. Keep DOM children and accessibility unchanged.
- Reuse the same `AssetImageStore` in `CharacterPreviewCanvas.tsx` so previews and the live scene resolve the same bitmaps.

### Failure and compatibility behavior

- A missing path, decode error, or unsupported `ImageBitmap` path must leave the current procedural or CSS fallback visible and log at most one diagnostic per asset ID. A failed CSS border image keeps the current palette border/panel treatment.
- Asset cache loading and failure must not change persisted world data or asset IDs.
- Do not load or display records categorized as `asset_reference` as gameplay sprites.
- Do not block scene rendering on network requests; all assets are local public files.

## Scope

Included: correcting the 24 exact mappings; implementing the cache; preloading current scene assets; connecting compatible definition art to character, object, preview, and nine-slice renderers; preserving fallback behavior; documenting any assets whose geometry/state makes them unsuitable for runtime drawing.

Not included: adding all new objects to the Decorate Mode catalog, changing world layouts/default placements, re-authoring image geometry, replacing the custom Canvas engine, or introducing Phaser.

## Verification

- Add focused tests for cache key lookup, successful decode, failure caching, and disposal where browser APIs can be mocked.
- Add mapping assertions for all 24 expected definition IDs and verify their records point at existing PNG paths.
- Run `npx tsx --test src/domain/domain.test.ts`, `npm run lint`, and `npm run build`.
- Run the game and inspect a room, Character Studio preview, and each nine-slice family; confirm no broken image paths, no frame stalls, and correct fallback behavior when a bitmap is unavailable.

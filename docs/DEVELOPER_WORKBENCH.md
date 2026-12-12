# Meadowloom — Developer Content Workbench

The Developer Content Workbench (`src/components/DeveloperWorkbench.tsx`) is an internal production, inspection, and debugging environment clearly separated from player-facing tools via the dark `neutral_utility` studio surface.

## Implemented Workbench Tools

1. **Always-Accessible Debug Overlay Bar**:
   - Toggle visual canvas overlays live without interrupting gameplay: `Anchors` (feet/head/hand/object origin pins), `Hitboxes`, `Interact Pts` (green vectors to interaction arrival coordinates), `Depth Y` (sort baselines), `Walk Zone`, and `Entity IDs`.
2. **Runtime Debugger Tab**:
   - Pause/Resume simulation, single-step `+0.25s`, reset all character poses/occupancy, teleport characters to center, inspect live routine fallback reasoning, and read the streaming Domain Event Log.
3. **Anchor & Hitbox Editor Tab**:
   - Select any `ObjectDef` and adjust `interactionOffsetX`, `interactionOffsetY`, `hitboxWidth`, and `hitboxHeight` via sliders with immediate canvas feedback; overrides persist in `world.anchorOverrides`.
4. **Character & Animation Inspector Tab**:
   - Live `CharacterPreviewCanvas` with anchor/hitbox pins enabled, compatibility validation report (`validateCharacterAppearance`), and one-click pose playback across all 8 `ANIMATION_DEFS`.
5. **Definition Schema Browser Tab**:
   - Counts and formatted JSON schema inspection for all `OBJECT_DEFS`, `INTERACTION_DEFS`, `CLOTHING_DEFS`, and `HAIR_DEFS`.
6. **Asset Registry & Interactive Nine-Slice Validator Tab**:
   - Live `auditAssetRegistry()` report (Ready vs Missing Refs vs Planned/Unused), searchable asset table showing Flow Batch ID and file path, and an interactive Nine-Slice width/height scaler testing all 6 UI families.
7. **Content Packages Tab**:
   - Export all current definitions & asset records as a versioned `ContentPackage` JSON (`schemaVersion: 1`), or paste/validate custom packs to catch duplicate IDs, schema mismatches, and missing asset references.

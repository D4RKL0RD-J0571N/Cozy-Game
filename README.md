# Meadowloom — 2D Cozy Life Sandbox

**Meadowloom** is an original, expandable 2D cutaway dollhouse life sandbox paired with a player-facing creative studio and an integrated Developer Content Workbench.

## Implemented Vertical Slice (Phase 2)

- **Sunlit Cutaway Rooms**: Two playable cutaway rooms (`Sunlit Living Studio` and `Bramble Kitchenette`) with customizable wall finishes, floor materials, live daylight shifts, and Y-sorted depth rendering.
- **Modular 12-Layer Characters**: Three starter residents (`Clara`, `Milo`, `Pip`) rendered from composable body silhouettes, skin tones, faces, front/rear hairstyles, tops, bottoms, shoes, accessories, and held props.
- **Capability-Driven Interactions**: Reusable interaction vocabulary (`sit`, `sleep`, `read`, `toggle_light`, `open_close`, `make_tea`, `take_snack`, `water_plant`, `open_curtain`, `open_wardrobe`, `admire`, `wave_chat`).
- **Player Creation Suite**:
  - **Character Studio & Wardrobe** (create, duplicate, delete, live canvas preview, outfit presets).
  - **Room Editor (Decorate Mode)** (drag-and-drop placement with floor/wall rules, color variants, flip, lock, depth nudge, duplicate, delete, undo/redo, wall & floor finishes).
  - **Stories Studio** (editable character relationships and optional autonomous daily routines with graceful fallbacks).
  - **Worlds & Save Slots** (multi-world IndexedDB persistence with JSON export/import).
- **Developer Content Workbench**:
  - Runtime Debugger (pause/step simulation, character & routine diagnostics, teleport, event log).
  - Anchor & Hitbox Editor (live visual debug overlays and real-time anchor tuning).
  - Character & Animation Inspector.
  - Definition Schema Browser, Asset Registry Auditor, Interactive Nine-Slice UI Validator, and Content Package Validator.

## Development Commands

```bash
npm run dev       # Start Vite dev server on port 3000
npm run build     # Production Vite bundle
npm run lint      # TypeScript type-check (tsc --noEmit)
npx tsx --test src/domain/domain.test.ts  # Pure domain unit tests
```

## Documentation Index

- [Game Design](docs/GAME_DESIGN.md)
- [Product Strategy](docs/PRODUCT_STRATEGY.md)
- [Art Direction (5 Proposals + Final Spec)](docs/ART_DIRECTION.md)
- [Asset Production Guide & Nine-Slice Spec](docs/ASSET_PRODUCTION_GUIDE.md)
- [Google Flow Prompt Catalog (Batches 00–26)](docs/FLOW_PROMPT_CATALOG.md)
- [Asset Catalog](docs/ASSET_CATALOG.md)
- [Character System](docs/CHARACTER_SYSTEM.md)
- [Interaction System](docs/INTERACTION_SYSTEM.md)
- [Scene System](docs/SCENE_SYSTEM.md)
- [Player Tools](docs/PLAYER_TOOLS.md)
- [Developer Workbench](docs/DEVELOPER_WORKBENCH.md)
- [Architecture](docs/ARCHITECTURE.md)
- [Persistence & Migrations](docs/PERSISTENCE.md)
- [Technical Decisions (Phaser vs Canvas 2D)](docs/TECHNICAL_DECISIONS.md)
- [Implementation Roadmap](docs/ROADMAP.md)

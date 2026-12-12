# Meadowloom — System Architecture

## 1. Strict Layered Boundaries

```
src/
├── domain/                  # Pure TypeScript, zero React/Canvas dependencies (unit-tested via node:test)
│   ├── types.ts             # Definitions vs Configurations vs Runtime Instances
│   ├── definitions.ts       # Immutable content blueprints & interaction vocabulary
│   ├── nineSlice.ts         # 6 Nine-Slice UI geometry & palette specs
│   ├── assetRegistry.ts     # Asset manifest & missing/unused reference auditor
│   ├── validation.ts        # Compatibility, placement clamping, routine resolution, package validation
│   ├── simulation.ts        # Deterministic clamped-dt world step, interactions, routines, undo snapshots
│   ├── defaultWorld.ts      # Seed world ("Willow Cottage")
│   └── domain.test.ts       # Automated unit tests
├── persistence/
│   └── worldStore.ts        # IndexedDB store, schema migration, save recovery, localStorage fallback
├── engine/                  # HTML5 Canvas 2D renderer & Web Audio (decoupled from React reconciliation)
│   ├── SceneRenderer.ts     # Cutaway room backdrop, Y-sorting, hit-testing, pooled particles
│   ├── drawCharacter.ts     # 12-layer Storybook Gouache character renderer
│   ├── drawObjects.ts       # Modular cutaway furniture & prop renderer + debug overlays
│   └── soundEffects.ts      # Procedural cozy Web Audio feedback
└── components/              # React 19 UI (HUD, Player Creation Tools, Developer Workbench)
    ├── NineSlicePanel.tsx
    ├── CharacterPreviewCanvas.tsx
    ├── TitleScreenOverlay.tsx
    ├── DecoratePanel.tsx
    ├── CharacterStudioModal.tsx
    ├── StoryStudioModal.tsx
    ├── WorldsModal.tsx
    └── DeveloperWorkbench.tsx
```

## 2. React ↔ 60 FPS Simulation Decoupling

- `App.tsx` stores the mutable `WorldSaveData` in `worldRef` and mounts the `requestAnimationFrame` loop once (`useEffect(..., [])`).
- High-frequency movement, breathing, particles, and canvas drawing run completely outside React reconciliation.
- React HUD state refreshes on discrete user events and a lightweight `~3Hz` clock/status throttle (`bumpUi()`).
- Canvas `screenToWorld` coordinates update dynamically via `ResizeObserver`.

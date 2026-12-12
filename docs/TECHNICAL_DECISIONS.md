# Meadowloom — Technical Decisions Log

## ADR-001: 2D Rendering Layer — Custom HTML5 Canvas 2D Engine vs. Phaser 3

### Context
Meadowloom requires a pure 2D cutaway dollhouse renderer supporting:
- 12-layer compositional characters with live color/part swapping inside both the room scene and React Character Creator / Wardrobe modals.
- Arbitrary drag-and-drop placement, Y-depth sorting, exact hitbox/anchor visualization, and smooth headless/browser responsiveness.

### Evaluation Matrix

| Criterion | Phaser 3 | Custom Canvas 2D Engine (`src/engine/`) |
| --- | --- | --- |
| **Sprite Composition (12-layer character)** | Requires managing nested `Phaser.GameObjects.Container` trees and syncing texture tints across instances. | Direct procedural + PNG layered draw calls (`drawCharacter`) with instant tinting and zero container overhead. |
| **Multi-Canvas Previews (Creator/Wardrobe)** | Spawning secondary Phaser instances inside React modals is heavy and risks WebGL context limits. | `CharacterPreviewCanvas` reuses the exact `drawCharacter()` function directly on a lightweight `<canvas>`. |
| **Depth Sorting** | Uses `setDepth(y)` per GameObject; tricky with Containers and child layers. | Single explicit sorted draw list per frame (`floor_decor` → `wall` → Y-sorted `furniture + chars` → `particles`). |
| **Animation** | Sprite-sheet frame animations work well, less flexible for procedural breathing/blinking/distance-synced gait. | Smooth hybrid: distance-synced procedural transforms today, seamlessly swappable with Flow PNG frames tomorrow. |
| **Drag & Drop + Hitboxes** | Built-in `setInteractive()`, requires manual sync when hitboxes change in Anchor Editor. | Direct `screenToWorld` + `hitTestObject` reading live `AnchorOverride` metrics from the Workbench. |
| **Scene Management** | Full multi-scene lifecycle (overkill for single-canvas cutaway room swapping). | Room switching swaps `activeRoomId` in pure domain data instantly. |
| **Performance & Headless Rendering** | Heavy WebGL fallback under CPU software rendering (~1.5MB dependency). | Zero extra runtime bundle, fast Canvas 2D rendering, zero-GC pooled particle ring buffer. |
| **Asset Loading** | Strong built-in loader (`this.load.image`). | Straightforward async `ImageBitmap` / `HTMLImageElement` cache bound to `ASSET_REGISTRY`. |
| **Developer Tooling** | Requires custom debug graphics layers synced to Phaser objects. | Inline debug overlays (`showAnchors`, `showHitboxes`, `showInteractionPoints`, `showDepthLines`, `showWalkBounds`) drawn in the exact same transform stack. |
| **Long-Term Maintainability** | Tied to Phaser major-version APIs and global canvas ownership. | 100% typed TypeScript owned by the project; zero lock-in; trivially testable domain separation. |

### Decision
**Adopt a purpose-built Custom HTML5 Canvas 2D Renderer (`src/engine/SceneRenderer.ts`, `drawCharacter.ts`, `drawObjects.ts`)** while keeping all domain logic (`src/domain/`) engine-agnostic. If future phases require GPU shader post-processing or thousands of simultaneous animated sprites, PixiJS or Phaser can be swapped in behind the same `WorldSaveData` boundary without rewriting gameplay or tools.

## ADR-002: Local Persistence — IndexedDB with Versioned Schema & Recovery
- Primary store: IndexedDB (`meadowloom_sandbox_db`, object store `worlds`) via `src/persistence/worldStore.ts`.
- Automatically migrates older `schemaVersion` payloads and strips transient animation/walk paths before saving so loaded rooms resume cleanly.

## ADR-003: Separation of Definitions, Configurations, and Runtime Instances
- All blueprints live in `src/domain/definitions.ts` (immutable, keyed by stable IDs).
- Editable variations (colors, variants, routines, relationships) live in configuration objects.
- Live positions, occupancy, poses, and open/lit states live in runtime instances.

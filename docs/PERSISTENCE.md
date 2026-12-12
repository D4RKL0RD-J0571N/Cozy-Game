# Meadowloom — Persistence & Save Migration

## 1. Storage Architecture (`src/persistence/worldStore.ts`)

- **Primary Engine**: Browser **IndexedDB** (`meadowloom_sandbox_db`, object store `worlds`, keyed by stable `world.id`).
- **Graceful Fallback**: If IndexedDB is blocked in a restricted environment, automatically falls back to `localStorage` under `meadowloom_world_v1_<id>`.
- **Auto-Save**: Automatically persists active world state on every room edit, character edit, relationship/routine edit, and every 6 seconds during active play.

## 2. Clean Domain Serialization

`serializeWorldForSave()` strips transient runtime state before writing:
- Converts in-progress `'walk'` poses back to `'idle'`.
- Clears transient `targetX/targetY`, `pendingInteraction`, and active `bubble` overlays.
- Preserves persistent state: rooms, wall/floor styles, character appearances, saved outfits, relationships, routines, object positions/variants/open/lit/watered states, and Workbench `anchorOverrides`.

## 3. Versioning, Migration & Recovery

- Every save carries `schemaVersion: 1` (`CURRENT_SCHEMA_VERSION`).
- `migrateAndRecoverWorld()` validates payloads with `validateWorldSaveData()`:
  - Upgrades older schema versions non-destructively without rewriting valid user creations.
  - Repairs broken `activeRoomId`, `activeCharacterId`, or stale `occupantIds` referencing deleted characters.
  - Falls back cleanly to a fresh `Willow Cottage` if a pasted/corrupted JSON file cannot be parsed.
- Players can export any world as a portable `.json` backup and re-import it into a new world slot inside **Worlds & Saves**.

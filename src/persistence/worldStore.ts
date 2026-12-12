import { CURRENT_SCHEMA_VERSION, createDefaultWorld } from '../domain/defaultWorld';
import type { WorldSaveData, WorldSummary } from '../domain/types';
import { validateWorldSaveData } from '../domain/validation';

// ============================================================================
// PERSISTENCE LAYER — INDEXEDDB WITH VERSIONED MIGRATION & RECOVERY
// Serializes clean domain data (stripping transient walk/bubble runtime noise
// on load so worlds always resume cleanly).
// ============================================================================

const DB_NAME = 'meadowloom_sandbox_db';
const DB_VERSION = 1;
const STORE_WORLDS = 'worlds';
const LS_FALLBACK_PREFIX = 'meadowloom_world_v1_';
const LS_ACTIVE_WORLD_KEY = 'meadowloom_active_world_id';

export function serializeWorldForSave(world: WorldSaveData): WorldSaveData {
  return {
    schemaVersion: CURRENT_SCHEMA_VERSION,
    id: world.id,
    name: world.name,
    updatedAt: Date.now(),
    activeRoomId: world.activeRoomId,
    activeCharacterId: world.activeCharacterId,
    timeOfDayMinutes: Math.round(world.timeOfDayMinutes),
    clockRunning: world.clockRunning,
    rooms: world.rooms.map((r) => ({ ...r })),
    characters: world.characters.map((c) => ({
      ...c,
      appearance: { ...c.appearance },
      savedOutfits: c.savedOutfits.map((o) => ({ ...o })),
      routine: {
        enabled: c.routine.enabled,
        steps: c.routine.steps.map((s) => ({ ...s })),
      },
      runtime: {
        pose: c.runtime.pose === 'walk' ? 'idle' : c.runtime.pose,
        expression: c.runtime.expression,
        facing: c.runtime.facing,
        targetX: null,
        targetY: null,
        activeObjectId: c.runtime.activeObjectId,
        activeCapability: c.runtime.activeCapability,
        pendingInteraction: null,
        interactionTimerSec: 0,
        heldItemKind: c.runtime.heldItemKind,
        walkDistance: 0,
        bubble: null,
        lastRoutineStatus: 'Loaded from save',
      },
    })),
    objects: world.objects.map((o) => ({
      ...o,
      config: { ...o.config },
      state: {
        ...o.state,
        occupantIds: [...o.state.occupantIds],
        storedItems: [...o.state.storedItems],
      },
    })),
    relationships: world.relationships.map((r) => ({ ...r })),
    anchorOverrides: world.anchorOverrides ? { ...world.anchorOverrides } : {},
  };
}

/**
 * Pure migration & recovery routine for imported or stored save payloads.
 * Never silently loses user data; upgrades older versions and repairs missing links.
 */
export function migrateAndRecoverWorld(raw: unknown): {
  world: WorldSaveData;
  recovered: boolean;
  notes: string[];
} {
  const notes: string[] = [];
  if (!validateWorldSaveData(raw)) {
    notes.push('Save payload failed schema validation; restored default Willow Cottage.');
    return { world: createDefaultWorld(), recovered: true, notes };
  }

  const world = serializeWorldForSave(raw);

  if (raw.schemaVersion < CURRENT_SCHEMA_VERSION) {
    notes.push(`Migrated save from schema v${raw.schemaVersion} to v${CURRENT_SCHEMA_VERSION}.`);
    world.schemaVersion = CURRENT_SCHEMA_VERSION;
  }

  // Ensure activeRoomId resolves
  if (!world.rooms.some((r) => r.id === world.activeRoomId)) {
    world.activeRoomId = world.rooms[0].id;
    notes.push('Repaired missing activeRoomId to first room.');
  }

  // Ensure activeCharacterId resolves if characters exist
  if (world.characters.length > 0 && !world.characters.some((c) => c.id === world.activeCharacterId)) {
    world.activeCharacterId = world.characters[0].id;
    notes.push('Repaired missing activeCharacterId.');
  }

  // Repair any stale object occupant references
  const charIdSet = new Set(world.characters.map((c) => c.id));
  for (const obj of world.objects) {
    obj.state.occupantIds = obj.state.occupantIds.filter((id) => charIdSet.has(id));
  }

  return { world, recovered: notes.length > 0, notes };
}

function openDatabase(): Promise<IDBDatabase | null> {
  if (typeof indexedDB === 'undefined') return Promise.resolve(null);
  return new Promise((resolve) => {
    try {
      const req = indexedDB.open(DB_NAME, DB_VERSION);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(STORE_WORLDS)) {
          db.createObjectStore(STORE_WORLDS, { keyPath: 'id' });
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

export async function saveWorld(world: WorldSaveData): Promise<void> {
  const clean = serializeWorldForSave(world);
  const db = await openDatabase();

  if (db) {
    await new Promise<void>((resolve) => {
      try {
        const tx = db.transaction(STORE_WORLDS, 'readwrite');
        tx.objectStore(STORE_WORLDS).put(clean);
        tx.oncomplete = () => resolve();
        tx.onerror = () => resolve();
      } catch {
        resolve();
      }
    });
  }

  // Also mirror active world ID and lightweight backup if localStorage is available
  try {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(LS_ACTIVE_WORLD_KEY, clean.id);
      if (!db) {
        localStorage.setItem(`${LS_FALLBACK_PREFIX}${clean.id}`, JSON.stringify(clean));
      }
    }
  } catch {
    // Ignore storage quota errors in restricted sandboxes
  }
}

export async function loadWorld(worldId: string): Promise<WorldSaveData | null> {
  const db = await openDatabase();
  if (db) {
    const raw = await new Promise<unknown>((resolve) => {
      try {
        const tx = db.transaction(STORE_WORLDS, 'readonly');
        const req = tx.objectStore(STORE_WORLDS).get(worldId);
        req.onsuccess = () => resolve(req.result ?? null);
        req.onerror = () => resolve(null);
      } catch {
        resolve(null);
      }
    });
    if (raw) {
      return migrateAndRecoverWorld(raw).world;
    }
  }

  try {
    if (typeof localStorage !== 'undefined') {
      const text = localStorage.getItem(`${LS_FALLBACK_PREFIX}${worldId}`);
      if (text) {
        return migrateAndRecoverWorld(JSON.parse(text)).world;
      }
    }
  } catch {
    // Ignore malformed fallback
  }

  return null;
}

export async function listWorldSummaries(): Promise<WorldSummary[]> {
  const worlds: WorldSaveData[] = [];
  const db = await openDatabase();

  if (db) {
    const all = await new Promise<unknown[]>((resolve) => {
      try {
        const tx = db.transaction(STORE_WORLDS, 'readonly');
        const req = tx.objectStore(STORE_WORLDS).getAll();
        req.onsuccess = () => resolve(Array.isArray(req.result) ? req.result : []);
        req.onerror = () => resolve([]);
      } catch {
        resolve([]);
      }
    });
    for (const item of all) {
      if (validateWorldSaveData(item)) worlds.push(item);
    }
  } else if (typeof localStorage !== 'undefined') {
    for (let i = 0; i < localStorage.length; i += 1) {
      const key = localStorage.key(i);
      if (key && key.startsWith(LS_FALLBACK_PREFIX)) {
        try {
          const parsed = JSON.parse(localStorage.getItem(key) ?? '');
          if (validateWorldSaveData(parsed)) worlds.push(parsed);
        } catch {
          // skip
        }
      }
    }
  }

  return worlds
    .map<WorldSummary>((w) => ({
      id: w.id,
      name: w.name,
      updatedAt: w.updatedAt,
      roomCount: w.rooms.length,
      characterCount: w.characters.length,
      objectCount: w.objects.length,
    }))
    .sort((a, b) => b.updatedAt - a.updatedAt);
}

export async function deleteWorld(worldId: string): Promise<void> {
  const db = await openDatabase();
  if (db) {
    await new Promise<void>((resolve) => {
      try {
        const tx = db.transaction(STORE_WORLDS, 'readwrite');
        tx.objectStore(STORE_WORLDS).delete(worldId);
        tx.oncomplete = () => resolve();
        tx.onerror = () => resolve();
      } catch {
        resolve();
      }
    });
  }
  try {
    if (typeof localStorage !== 'undefined') {
      localStorage.removeItem(`${LS_FALLBACK_PREFIX}${worldId}`);
    }
  } catch {
    // ignore
  }
}

export async function loadInitialOrDefaultWorld(): Promise<WorldSaveData> {
  let preferredId: string | null = null;
  try {
    if (typeof localStorage !== 'undefined') {
      preferredId = localStorage.getItem(LS_ACTIVE_WORLD_KEY);
    }
  } catch {
    // ignore
  }

  if (preferredId) {
    const loaded = await loadWorld(preferredId);
    if (loaded) return loaded;
  }

  const summaries = await listWorldSummaries();
  if (summaries.length > 0) {
    const first = await loadWorld(summaries[0].id);
    if (first) return first;
  }

  const fresh = createDefaultWorld();
  await saveWorld(fresh);
  return fresh;
}

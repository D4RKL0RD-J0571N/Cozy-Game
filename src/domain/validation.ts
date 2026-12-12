import { ASSET_REGISTRY } from './assetRegistry';
import {
  BODY_DEF_MAP,
  CLOTHING_DEF_MAP,
  HAIR_DEF_MAP,
  INTERACTION_DEFS,
  OBJECT_DEF_MAP,
} from './definitions';
import type {
  AnchorOverride,
  CapabilityId,
  CharacterAppearanceConfig,
  CharacterInstance,
  ContentPackage,
  ObjectDef,
  ObjectInstance,
  RoomInstance,
  RoutineStepConfig,
  WorldSaveData,
} from './types';

// ============================================================================
// PURE DOMAIN VALIDATION & RESOLUTION
// ============================================================================

export interface ValidationResult {
  valid: boolean;
  errors: string[];
  warnings: string[];
}

export function validateCharacterAppearance(
  appearance: CharacterAppearanceConfig,
): ValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];

  const body = BODY_DEF_MAP[appearance.bodyId];
  if (!body) {
    errors.push(`Unknown body silhouette ID: ${appearance.bodyId}`);
  }

  const hair = HAIR_DEF_MAP[appearance.hairId];
  if (!hair) {
    errors.push(`Unknown hairstyle ID: ${appearance.hairId}`);
  } else if (!hair.compatibleHeads.includes(appearance.headShape)) {
    errors.push(`Hairstyle "${hair.name}" is incompatible with head shape "${appearance.headShape}"`);
  }

  const slots: Array<{ label: string; id: string | null }> = [
    { label: 'top', id: appearance.topId },
    { label: 'bottom', id: appearance.bottomId },
    { label: 'shoes', id: appearance.shoesId },
    { label: 'accessory', id: appearance.accessoryId },
  ];

  for (const s of slots) {
    if (!s.id) continue;
    const def = CLOTHING_DEF_MAP[s.id];
    if (!def) {
      errors.push(`Unknown ${s.label} clothing ID: ${s.id}`);
    } else if (def.slot !== s.label) {
      errors.push(`Clothing "${def.id}" belongs to slot "${def.slot}", not "${s.label}"`);
    } else if (body && !def.compatibleBodies.includes(body.id)) {
      errors.push(`Clothing "${def.name}" is incompatible with body "${body.name}"`);
    }
  }

  return { valid: errors.length === 0, errors, warnings };
}

export function getEffectiveObjectMetrics(
  def: ObjectDef,
  overrides?: Record<string, AnchorOverride>,
): AnchorOverride {
  const ov = overrides?.[def.id];
  if (ov) return ov;
  return {
    anchorX: def.anchorX,
    anchorY: def.anchorY,
    interactionOffsetX: def.interactionOffsetX,
    interactionOffsetY: def.interactionOffsetY,
    hitboxWidth: def.hitboxWidth,
    hitboxHeight: def.hitboxHeight,
  };
}

export function clampObjectPlacement(
  def: ObjectDef,
  room: RoomInstance,
  x: number,
  y: number,
): { x: number; y: number } {
  const marginX = Math.max(36, def.width * 0.48);
  const clampedX = Math.max(marginX, Math.min(room.width - marginX, x));

  if (def.placementLayer === 'wall') {
    const minWallY = 128;
    const maxWallY = room.floorTopY - Math.max(46, def.height * 0.45);
    return {
      x: Math.round(clampedX),
      y: Math.round(Math.max(minWallY, Math.min(maxWallY, y))),
    };
  }

  if (def.placementLayer === 'floor_decor') {
    const minRugY = room.floorTopY + 46;
    const maxRugY = room.floorBottomY - 24;
    return {
      x: Math.round(clampedX),
      y: Math.round(Math.max(minRugY, Math.min(maxRugY, y))),
    };
  }

  // Standard floor & tabletop/handheld objects stay cleanly on the walkable cutaway floor plane
  const minFloorY = room.floorTopY + 12;
  const maxFloorY = room.floorBottomY - 12;
  return {
    x: Math.round(clampedX),
    y: Math.round(Math.max(minFloorY, Math.min(maxFloorY, y))),
  };
}

export function clampCharacterPosition(
  room: RoomInstance,
  x: number,
  y: number,
): { x: number; y: number } {
  return {
    x: Math.max(54, Math.min(room.width - 54, x)),
    y: Math.max(room.floorTopY + 18, Math.min(room.floorBottomY - 10, y)),
  };
}

export interface DiscoveredAction {
  capability: CapabilityId;
  label: string;
  available: boolean;
  reason?: string;
}

export function discoverObjectActions(
  obj: ObjectInstance,
  character: CharacterInstance,
): DiscoveredAction[] {
  const def = OBJECT_DEF_MAP[obj.defId];
  if (!def) return [];

  const actions: DiscoveredAction[] = [];

  for (const cap of def.capabilities) {
    const intDef = INTERACTION_DEFS[cap];
    if (!intDef) continue;

    let label = intDef.label;
    if (cap === 'toggle_light') {
      label = obj.state.isLit ? 'Turn Lamp Off' : 'Turn Lamp On';
    } else if (cap === 'open_close') {
      label = obj.state.isOpen ? 'Close Door' : 'Open Door';
    } else if (cap === 'open_curtain') {
      label = obj.state.curtainOpen ? 'Close Curtains' : 'Open Curtains';
    } else if (cap === 'water_plant') {
      label = obj.state.isWatered ? 'Mist Leaves Again' : 'Water Plant';
    }

    let available = true;
    let reason: string | undefined;

    if (intDef.requiresUnoccupied && def.maxOccupants !== undefined) {
      const otherOccupants = obj.state.occupantIds.filter((id) => id !== character.id);
      if (otherOccupants.length >= def.maxOccupants) {
        available = false;
        reason = 'Already occupied';
      }
    }

    actions.push({ capability: cap, label, available, reason });
  }

  return actions;
}

export interface RoutineResolution {
  status: 'matched' | 'fallback_alternative' | 'fallback_idle';
  objectId: string | null;
  capability: CapabilityId | null;
  reason: string;
}

/**
 * Resolves a routine step inside the character's current room with graceful
 * fallback rules so missing, moved, or occupied objects never freeze behavior.
 */
export function resolveRoutineStep(
  step: RoutineStepConfig,
  character: CharacterInstance,
  roomObjects: readonly ObjectInstance[],
): RoutineResolution {
  const matchesCapability = (obj: ObjectInstance, cap: CapabilityId): boolean => {
    const def = OBJECT_DEF_MAP[obj.defId];
    if (!def || !def.capabilities.includes(cap)) return false;
    const intDef = INTERACTION_DEFS[cap];
    if (intDef?.requiresUnoccupied && def.maxOccupants !== undefined) {
      const others = obj.state.occupantIds.filter((id) => id !== character.id);
      if (others.length >= def.maxOccupants) return false;
    }
    return true;
  };

  // 1. Try exact match with preferred tag
  if (step.preferredObjectTag) {
    const tagged = roomObjects.find((obj) => {
      const def = OBJECT_DEF_MAP[obj.defId];
      return def?.tags.includes(step.preferredObjectTag!) && matchesCapability(obj, step.capability);
    });
    if (tagged) {
      return {
        status: 'matched',
        objectId: tagged.id,
        capability: step.capability,
        reason: `Matched "${step.label}" on ${tagged.defId}`,
      };
    }
  }

  // 2. Try any object in room supporting requested capability
  const anyMatching = roomObjects.find((obj) => matchesCapability(obj, step.capability));
  if (anyMatching) {
    return {
      status: 'matched',
      objectId: anyMatching.id,
      capability: step.capability,
      reason: `Matched "${step.label}" on available ${anyMatching.defId}`,
    };
  }

  // 3. Graceful fallback: find an alternative cozy activity (admire or sit)
  const fallbackCaps: CapabilityId[] = ['admire', 'sit', 'rest'];
  for (const fbCap of fallbackCaps) {
    const alt = roomObjects.find((obj) => matchesCapability(obj, fbCap));
    if (alt) {
      return {
        status: 'fallback_alternative',
        objectId: alt.id,
        capability: fbCap,
        reason: `Target for "${step.label}" unavailable; gracefully fell back to ${fbCap} on ${alt.defId}`,
      };
    }
  }

  // 4. Room is completely empty or everything occupied: idle peacefully
  return {
    status: 'fallback_idle',
    objectId: null,
    capability: null,
    reason: `No available targets for "${step.label}"; idling safely`,
  };
}

export function validateContentPackage(pkg: unknown): ValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];

  if (!pkg || typeof pkg !== 'object') {
    return { valid: false, errors: ['Package must be a valid JSON object.'], warnings };
  }

  const candidate = pkg as Partial<ContentPackage>;
  if (!candidate.packageId || typeof candidate.packageId !== 'string') {
    errors.push('Missing string "packageId".');
  }
  if (!candidate.version || typeof candidate.version !== 'string') {
    errors.push('Missing string "version".');
  }
  if (candidate.schemaVersion !== 1) {
    errors.push(`Unsupported schemaVersion "${String(candidate.schemaVersion)}" (expected 1).`);
  }

  const seenIds = new Set<string>();
  const existingAssetIds = new Set<string>([
    ...ASSET_REGISTRY.map((a) => a.id),
    ...(Array.isArray(candidate.assets) ? candidate.assets.map((a) => a.id) : []),
  ]);

  const checkCollection = (
    name: string,
    items: Array<{ id?: string; assetId?: string }> | undefined,
  ) => {
    if (!items) return;
    if (!Array.isArray(items)) {
      errors.push(`Field "${name}" must be an array.`);
      return;
    }
    for (const item of items) {
      if (!item.id) {
        errors.push(`Entry in "${name}" is missing a stable "id".`);
        continue;
      }
      if (seenIds.has(item.id)) {
        errors.push(`Duplicate definition ID detected: "${item.id}".`);
      }
      seenIds.add(item.id);
      if (item.assetId && !existingAssetIds.has(item.assetId)) {
        errors.push(`Definition "${item.id}" references missing asset "${item.assetId}".`);
      }
    }
  };

  checkCollection('objects', candidate.objects);
  checkCollection('clothing', candidate.clothing);
  checkCollection(
    'hair',
    candidate.hair?.map((h) => ({ id: h.id, assetId: h.frontAssetId })),
  );

  if (
    (!candidate.objects || candidate.objects.length === 0) &&
    (!candidate.clothing || candidate.clothing.length === 0) &&
    (!candidate.hair || candidate.hair.length === 0)
  ) {
    warnings.push('Package contains zero definitions.');
  }

  return { valid: errors.length === 0, errors, warnings };
}

export function validateWorldSaveData(data: unknown): data is WorldSaveData {
  if (!data || typeof data !== 'object') return false;
  const w = data as Partial<WorldSaveData>;
  return (
    typeof w.id === 'string' &&
    typeof w.name === 'string' &&
    typeof w.schemaVersion === 'number' &&
    Array.isArray(w.rooms) &&
    w.rooms.length > 0 &&
    Array.isArray(w.characters) &&
    Array.isArray(w.objects) &&
    Array.isArray(w.relationships)
  );
}

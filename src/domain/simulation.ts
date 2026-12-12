import { INTERACTION_DEFS, OBJECT_DEF_MAP } from './definitions';
import type {
  CapabilityId,
  CharacterInstance,
  DomainEvent,
  ObjectInstance,
  RelationshipConfig,
  RoomInstance,
  WorldSaveData,
} from './types';
import {
  clampCharacterPosition,
  clampObjectPlacement,
  getEffectiveObjectMetrics,
  resolveRoutineStep,
} from './validation';

// ============================================================================
// PURE DETERMINISTIC SIMULATION ENGINE
// Zero React or Canvas coupling; easily unit-tested with fixed dt steps.
// ============================================================================

export const WALK_SPEED_PX_PER_SEC = 148;
export const REACH_THRESHOLD_PX = 24;
export const GAME_MINUTES_PER_REAL_SEC = 2.5; // 1 in-game hour every 24 real seconds

export interface SimulationTickResult {
  events: DomainEvent[];
  openWardrobeForCharId: string | null;
  particleBursts: Array<{
    x: number;
    y: number;
    kind: 'sparkle' | 'heart' | 'water' | 'zzz';
  }>;
}

let eventCounter = 1;
const lastGreetingMinuteByPair = new Map<string, number>();

export function createDomainEvent(
  category: DomainEvent['category'],
  message: string,
): DomainEvent {
  eventCounter += 1;
  return {
    id: `evt_${Date.now()}_${eventCounter}`,
    timestamp: Date.now(),
    category,
    message,
  };
}

export function releaseCharacterFromObject(
  world: WorldSaveData,
  char: CharacterInstance,
): void {
  if (!char.runtime.activeObjectId) return;
  const obj = world.objects.find((o) => o.id === char.runtime.activeObjectId);
  if (obj) {
    obj.state.occupantIds = obj.state.occupantIds.filter((id) => id !== char.id);
  }
  char.runtime.activeObjectId = null;
  char.runtime.activeCapability = null;
}

export function commandCharacterWalk(
  world: WorldSaveData,
  characterId: string,
  targetX: number,
  targetY: number,
): void {
  const char = world.characters.find((c) => c.id === characterId);
  if (!char) return;
  const room = world.rooms.find((r) => r.id === char.roomId);
  if (!room) return;

  releaseCharacterFromObject(world, char);
  const clamped = clampCharacterPosition(room, targetX, targetY);
  char.runtime.targetX = clamped.x;
  char.runtime.targetY = clamped.y;
  char.runtime.pendingInteraction = null;
  char.runtime.interactionTimerSec = 0;
  char.runtime.pose = 'walk';
}

export function commandCharacterInteract(
  world: WorldSaveData,
  characterId: string,
  objectId: string,
  capability: CapabilityId,
): DomainEvent | null {
  const char = world.characters.find((c) => c.id === characterId);
  const obj = world.objects.find((o) => o.id === objectId);
  if (!char || !obj) return null;

  const def = OBJECT_DEF_MAP[obj.defId];
  const intDef = INTERACTION_DEFS[capability];
  if (!def || !intDef || !def.capabilities.includes(capability)) return null;

  const room = world.rooms.find((r) => r.id === obj.roomId);
  if (!room) return null;

  // Move character into the object's room if needed
  if (char.roomId !== obj.roomId) {
    char.roomId = obj.roomId;
  }

  // If already occupying something else, stand up cleanly
  releaseCharacterFromObject(world, char);

  // Check occupancy precondition
  if (intDef.requiresUnoccupied && def.maxOccupants !== undefined) {
    const others = obj.state.occupantIds.filter((id) => id !== char.id);
    if (others.length >= def.maxOccupants) {
      char.runtime.bubble = {
        icon: 'note',
        text: 'Spot is taken',
        ttlSec: 2.4,
      };
      return createDomainEvent(
        'interaction',
        `${char.name} could not ${capability} on ${def.name} (already occupied).`,
      );
    }
  }

  const metrics = getEffectiveObjectMetrics(def, world.anchorOverrides);
  const destX = obj.x + (obj.config.flipped ? -metrics.interactionOffsetX : metrics.interactionOffsetX);
  const destY = obj.y + metrics.interactionOffsetY;
  const clamped = clampCharacterPosition(room, destX, destY);

  char.runtime.pendingInteraction = { objectId, capability };
  char.runtime.targetX = clamped.x;
  char.runtime.targetY = clamped.y;
  char.runtime.pose = 'walk';

  return createDomainEvent(
    'interaction',
    `${char.name} heading to ${def.name} (${intDef.label}).`,
  );
}

function executeArrivedInteraction(
  world: WorldSaveData,
  char: CharacterInstance,
  obj: ObjectInstance,
  capability: CapabilityId,
  result: SimulationTickResult,
): void {
  const def = OBJECT_DEF_MAP[obj.defId];
  const intDef = INTERACTION_DEFS[capability];
  if (!def || !intDef) return;

  // Verify object wasn't occupied while walking over
  if (intDef.requiresUnoccupied && def.maxOccupants !== undefined) {
    const others = obj.state.occupantIds.filter((id) => id !== char.id);
    if (others.length >= def.maxOccupants) {
      char.runtime.pose = 'idle';
      char.runtime.pendingInteraction = null;
      char.runtime.bubble = { icon: 'note', text: 'Busy now!', ttlSec: 2.2 };
      result.events.push(
        createDomainEvent(
          'interaction',
          `${char.name}'s ${capability} fell back to idle because ${def.name} became occupied.`,
        ),
      );
      return;
    }
  }

  char.runtime.activeObjectId = obj.id;
  char.runtime.activeCapability = capability;
  char.runtime.pose = intDef.targetPose;
  char.runtime.expression = intDef.targetExpression;
  char.runtime.interactionTimerSec = intDef.durationSec;
  char.runtime.pendingInteraction = null;
  char.runtime.facing = obj.x >= char.x ? 1 : -1;

  // Occupy & snap to seat offset if sitting/sleeping
  if (intDef.requiresUnoccupied) {
    if (!obj.state.occupantIds.includes(char.id)) {
      obj.state.occupantIds.push(char.id);
    }
    const slotIdx = obj.state.occupantIds.indexOf(char.id);
    if (def.sitOffsetX !== undefined && def.sitOffsetY !== undefined) {
      const multiOffset = slotIdx === 1 ? 48 : 0;
      const sx = def.sitOffsetX + multiOffset;
      char.x = obj.x + (obj.config.flipped ? -sx : sx);
      char.y = obj.y + 4; // keep depth just in front of sofa back
    }
  }

  // Apply capability state mutations
  switch (intDef.stateMutation) {
    case 'toggle_lit':
      obj.state.isLit = !obj.state.isLit;
      result.particleBursts.push({ x: obj.x, y: obj.y - def.height * 0.72, kind: 'sparkle' });
      break;
    case 'toggle_open':
      obj.state.isOpen = !obj.state.isOpen;
      result.particleBursts.push({ x: obj.x, y: obj.y - def.height * 0.5, kind: 'sparkle' });
      break;
    case 'toggle_curtain':
      obj.state.curtainOpen = !obj.state.curtainOpen;
      result.particleBursts.push({ x: obj.x, y: obj.y, kind: 'sparkle' });
      break;
    case 'water_plant':
      obj.state.isWatered = true;
      result.particleBursts.push({ x: obj.x, y: obj.y - def.height * 0.65, kind: 'water' });
      break;
    case 'give_tea':
      char.runtime.heldItemKind = 'teacup';
      result.particleBursts.push({ x: char.x, y: char.y - 84, kind: 'heart' });
      break;
    case 'give_book':
      char.runtime.heldItemKind = 'storybook';
      result.particleBursts.push({ x: char.x, y: char.y - 84, kind: 'sparkle' });
      break;
    case 'eat_snack':
      char.runtime.heldItemKind = 'cookie';
      obj.state.isOpen = true;
      result.particleBursts.push({ x: char.x, y: char.y - 84, kind: 'heart' });
      break;
    case 'pick_up_prop':
      char.runtime.heldItemKind = def.visualKind === 'storybook' ? 'storybook' : 'teacup';
      result.particleBursts.push({ x: obj.x, y: obj.y - 24, kind: 'sparkle' });
      break;
    case 'open_wardrobe_ui':
      obj.state.isOpen = true;
      result.openWardrobeForCharId = char.id;
      break;
    default:
      result.particleBursts.push({
        x: char.x,
        y: char.y - 96,
        kind: intDef.targetPose === 'sleep' ? 'zzz' : 'heart',
      });
      break;
  }

  char.runtime.bubble = {
    icon: intDef.bubbleIcon,
    text: intDef.verbPresent,
    ttlSec: Math.min(4.2, Math.max(2.2, intDef.durationSec * 0.55)),
  };

  result.events.push(
    createDomainEvent('interaction', `${char.name}: ${intDef.verbPresent} (${def.name}).`),
  );
}

export function getRelationshipBetween(
  relationships: readonly RelationshipConfig[],
  charAId: string,
  charBId: string,
): RelationshipConfig | undefined {
  return relationships.find(
    (r) =>
      (r.characterAId === charAId && r.characterBId === charBId) ||
      (r.characterAId === charBId && r.characterBId === charAId),
  );
}

/**
 * Advances the entire cozy world simulation by `rawDt` seconds (clamped <= 0.05s).
 * Mutates `world` in-place for zero-GC 60fps execution inside the canvas loop.
 */
export function stepWorldSimulation(
  world: WorldSaveData,
  rawDt: number,
  options?: { allowRoutineTrigger?: boolean },
): SimulationTickResult {
  const dt = Math.min(Math.max(rawDt, 0), 0.05);
  const result: SimulationTickResult = {
    events: [],
    openWardrobeForCharId: null,
    particleBursts: [],
  };

  if (world.clockRunning) {
    world.timeOfDayMinutes = (world.timeOfDayMinutes + dt * GAME_MINUTES_PER_REAL_SEC) % 1440;
  }

  const currentHour = Math.floor(world.timeOfDayMinutes / 60);

  for (const char of world.characters) {
    const rt = char.runtime;

    // 1. Decay thought/emote bubble
    if (rt.bubble) {
      rt.bubble.ttlSec -= dt;
      if (rt.bubble.ttlSec <= 0) {
        rt.bubble = null;
      }
    }

    // 2. Movement toward walk target
    if (rt.targetX !== null && rt.targetY !== null) {
      const dx = rt.targetX - char.x;
      const dy = rt.targetY - char.y;
      const dist = Math.hypot(dx, dy);

      if (dist <= REACH_THRESHOLD_PX * 0.35 || dist <= WALK_SPEED_PX_PER_SEC * dt) {
        char.x = rt.targetX;
        char.y = rt.targetY;
        rt.targetX = null;
        rt.targetY = null;

        if (rt.pendingInteraction) {
          const obj = world.objects.find((o) => o.id === rt.pendingInteraction!.objectId);
          if (obj && obj.roomId === char.roomId) {
            executeArrivedInteraction(world, char, obj, rt.pendingInteraction.capability, result);
          } else {
            // Object was deleted or moved away mid-walk -> graceful recovery
            rt.pendingInteraction = null;
            rt.pose = 'idle';
            rt.bubble = { icon: 'note', text: 'Hmm, it moved!', ttlSec: 2.2 };
            result.events.push(
              createDomainEvent(
                'routine',
                `${char.name}'s target object disappeared mid-walk; recovered to idle.`,
              ),
            );
          }
        } else {
          rt.pose = 'idle';
        }
      } else {
        const stepDist = WALK_SPEED_PX_PER_SEC * dt;
        char.x += (dx / dist) * stepDist;
        char.y += (dy / dist) * stepDist;
        rt.walkDistance += stepDist;
        rt.facing = dx >= 0 ? 1 : -1;
        rt.pose = 'walk';
      }
      continue;
    }

    // 3. Active interaction countdown
    if (rt.interactionTimerSec > 0) {
      rt.interactionTimerSec -= dt;
      if (rt.interactionTimerSec <= 0) {
        rt.interactionTimerSec = 0;
        releaseCharacterFromObject(world, char);
        rt.pose = 'idle';
        rt.expression = 'happy';
        if (rt.heldItemKind === 'cookie') {
          rt.heldItemKind = 'none';
        }
      }
      continue;
    }

    // 4. Optional Autonomous Routine Execution with Graceful Fallbacks
    if (options?.allowRoutineTrigger !== false && char.routine.enabled && world.clockRunning) {
      const activeStep = char.routine.steps.find(
        (s) => currentHour >= s.startHour && currentHour < s.endHour,
      );
      if (activeStep) {
        const roomObjects = world.objects.filter((o) => o.roomId === char.roomId);
        const resolution = resolveRoutineStep(activeStep, char, roomObjects);
        rt.lastRoutineStatus = resolution.reason;

        if (resolution.objectId && resolution.capability) {
          const evt = commandCharacterInteract(
            world,
            char.id,
            resolution.objectId,
            resolution.capability,
          );
          if (evt) result.events.push(evt);
        } else {
          // Graceful idle pause before re-checking routine
          rt.interactionTimerSec = 4.5;
          rt.pose = 'idle';
          rt.bubble = { icon: 'sparkle', text: 'Taking it easy', ttlSec: 2.2 };
          result.events.push(createDomainEvent('routine', `${char.name}: ${resolution.reason}`));
        }
      } else {
        rt.lastRoutineStatus = `No scheduled block at ${String(currentHour).padStart(2, '0')}:00`;
      }
    }
  }

  // 5. Relationship-driven friendly wave when idle companions meet nearby (with cooldown)
  const activeRoomChars = world.characters.filter((c) => c.roomId === world.activeRoomId);
  for (let i = 0; i < activeRoomChars.length; i += 1) {
    for (let j = i + 1; j < activeRoomChars.length; j += 1) {
      const a = activeRoomChars[i];
      const b = activeRoomChars[j];
      if (
        a.runtime.pose === 'idle' &&
        b.runtime.pose === 'idle' &&
        !a.runtime.bubble &&
        !b.runtime.bubble
      ) {
        const dist = Math.hypot(a.x - b.x, a.y - b.y);
        if (dist < 130) {
          const rel = getRelationshipBetween(world.relationships, a.id, b.id);
          const pairKey = [a.id, b.id].sort().join('::');
          const lastTime = lastGreetingMinuteByPair.get(pairKey) ?? -999;
          const elapsedGameMins =
            (world.timeOfDayMinutes - lastTime + 1440) % 1440;
          if (rel && (lastTime === -999 || elapsedGameMins >= 30)) {
            lastGreetingMinuteByPair.set(pairKey, world.timeOfDayMinutes);
            const label = rel.customLabel || rel.kind.replace('_', ' ');
            a.runtime.pose = 'wave';
            a.runtime.facing = b.x >= a.x ? 1 : -1;
            a.runtime.interactionTimerSec = 2.6;
            a.runtime.bubble = { icon: 'wave', text: `Hi, ${b.name}! (${label})`, ttlSec: 2.6 };
            b.runtime.facing = a.x >= b.x ? 1 : -1;
            b.runtime.expression = 'happy';
            b.runtime.bubble = { icon: 'heart', text: `Hey ${a.name}!`, ttlSec: 2.6 };
            result.particleBursts.push({ x: (a.x + b.x) * 0.5, y: Math.min(a.y, b.y) - 108, kind: 'heart' });
            result.events.push(
              createDomainEvent('interaction', `${a.name} waved to ${b.name} (${label}).`),
            );
          }
        }
      }
    }
  }

  return result;
}

// --- ROOM EDITING HELPERS & UNDO/REDO HISTORY -------------------------------

export function spawnObjectInRoom(
  world: WorldSaveData,
  defId: string,
  roomId: string,
  x: number,
  y: number,
): ObjectInstance | null {
  const def = OBJECT_DEF_MAP[defId];
  const room = world.rooms.find((r) => r.id === roomId);
  if (!def || !room) return null;

  const pos = clampObjectPlacement(def, room, x, y);
  const instance: ObjectInstance = {
    id: `obj_${defId}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 5)}`,
    defId,
    roomId,
    x: pos.x,
    y: pos.y,
    config: {
      variantId: def.variants[0]?.id ?? 'default',
      flipped: false,
      locked: false,
      layerBias: 0,
    },
    state: {
      isOpen: false,
      isLit: def.visualKind === 'floor_lamp',
      isWatered: false,
      curtainOpen: true,
      occupantIds: [],
      storedItems: [],
    },
  };
  world.objects.push(instance);
  return instance;
}

export function deleteObjectFromWorld(world: WorldSaveData, objectId: string): boolean {
  const idx = world.objects.findIndex((o) => o.id === objectId);
  if (idx === -1) return false;

  // Release any character interacting with this object gracefully
  for (const char of world.characters) {
    if (char.runtime.activeObjectId === objectId) {
      char.runtime.activeObjectId = null;
      char.runtime.activeCapability = null;
      char.runtime.pose = 'idle';
      char.runtime.interactionTimerSec = 0;
    }
    if (char.runtime.pendingInteraction?.objectId === objectId) {
      char.runtime.pendingInteraction = null;
      char.runtime.targetX = null;
      char.runtime.targetY = null;
      char.runtime.pose = 'idle';
    }
  }

  world.objects.splice(idx, 1);
  return true;
}

export function duplicateObjectInRoom(
  world: WorldSaveData,
  objectId: string,
): ObjectInstance | null {
  const orig = world.objects.find((o) => o.id === objectId);
  if (!orig) return null;
  const def = OBJECT_DEF_MAP[orig.defId];
  const room = world.rooms.find((r) => r.id === orig.roomId);
  if (!def || !room) return null;

  const pos = clampObjectPlacement(def, room, orig.x + 42, orig.y + 12);
  const copy: ObjectInstance = {
    id: `obj_${orig.defId}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 5)}`,
    defId: orig.defId,
    roomId: orig.roomId,
    x: pos.x,
    y: pos.y,
    config: { ...orig.config, locked: false },
    state: { ...orig.state, occupantIds: [], storedItems: [...orig.state.storedItems] },
  };
  world.objects.push(copy);
  return copy;
}

export function formatTimeOfDay(minutes: number): string {
  const clamped = ((Math.floor(minutes) % 1440) + 1440) % 1440;
  const h = Math.floor(clamped / 60);
  const m = clamped % 60;
  const period = h >= 12 ? 'PM' : 'AM';
  const hour12 = h % 12 === 0 ? 12 : h % 12;
  return `${hour12}:${String(m).padStart(2, '0')} ${period}`;
}

export function getRoomById(world: WorldSaveData, roomId: string): RoomInstance | undefined {
  return world.rooms.find((r) => r.id === roomId);
}

export interface RoomHistoryState {
  past: ObjectInstance[][];
  future: ObjectInstance[][];
}

export function cloneObjectsSnapshot(objects: readonly ObjectInstance[]): ObjectInstance[] {
  return objects.map((o) => ({
    ...o,
    config: { ...o.config },
    state: {
      ...o.state,
      occupantIds: [...o.state.occupantIds],
      storedItems: [...o.state.storedItems],
    },
  }));
}

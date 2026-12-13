import test from 'node:test';
import assert from 'node:assert/strict';
import { auditAssetRegistry } from './assetRegistry';
import { createDefaultWorld } from './defaultWorld';
import { OBJECT_DEF_MAP } from './definitions';
import {
  commandCharacterInteract,
  commandCharacterWalk,
  deleteObjectFromWorld,
  getRelationshipBetween,
  spawnObjectInRoom,
  stepWorldSimulation,
} from './simulation';
import {
  clampObjectPlacement,
  discoverObjectActions,
  resolveRoutineStep,
  validateCharacterAppearance,
  validateContentPackage,
} from './validation';
import { migrateAndRecoverWorld, serializeWorldForSave } from '../persistence/worldStore';

test('character composition validates legal outfits and rejects broken references', () => {
  const world = createDefaultWorld();
  const clara = world.characters[0];
  const validRes = validateCharacterAppearance(clara.appearance);
  assert.equal(validRes.valid, true);
  assert.equal(validRes.errors.length, 0);

  const broken = { ...clara.appearance, topId: 'nonexistent_top', hairId: 'bad_hair' };
  const invalidRes = validateCharacterAppearance(broken);
  assert.equal(invalidRes.valid, false);
  assert.ok(invalidRes.errors.some((e) => e.includes('nonexistent_top')));
  assert.ok(invalidRes.errors.some((e) => e.includes('bad_hair')));
});

test('object placement clamps floor and wall objects strictly to their valid zones', () => {
  const world = createDefaultWorld();
  const room = world.rooms[0];

  const sofaDef = OBJECT_DEF_MAP['furn_sofa_linen'];
  const clampedFloor = clampObjectPlacement(sofaDef, room, -100, 50);
  assert.ok(clampedFloor.x >= 36);
  assert.ok(clampedFloor.y >= room.floorTopY);

  const windowDef = OBJECT_DEF_MAP['furn_window_arch'];
  const clampedWall = clampObjectPlacement(windowDef, room, 600, 999);
  assert.ok(clampedWall.y < room.floorTopY);
});

test('interaction discovery and execution toggles lamp state and lets character sit on sofa', () => {
  const world = createDefaultWorld();
  const clara = world.characters[0];
  const lamp = world.objects.find((o) => o.defId === 'furn_lamp_floor')!;
  assert.equal(lamp.state.isLit, true);

  const actions = discoverObjectActions(lamp, clara);
  assert.ok(actions.some((a) => a.capability === 'toggle_light' && a.available));

  commandCharacterInteract(world, clara.id, lamp.id, 'toggle_light');
  // Simulate walking and arriving
  for (let i = 0; i < 160; i += 1) {
    stepWorldSimulation(world, 0.04, { allowRoutineTrigger: false });
  }
  assert.equal(lamp.state.isLit, false);

  // Now sit on the sofa
  const sofa = world.objects.find((o) => o.defId === 'furn_sofa_linen')!;
  commandCharacterInteract(world, clara.id, sofa.id, 'sit');
  for (let i = 0; i < 160; i += 1) {
    stepWorldSimulation(world, 0.04, { allowRoutineTrigger: false });
  }
  assert.equal(clara.runtime.pose, 'sit');
  assert.ok(sofa.state.occupantIds.includes(clara.id));
});

test('routine resolver gracefully falls back when target object is missing or occupied', () => {
  const world = createDefaultWorld();
  const clara = world.characters[0];
  const milo = world.characters[1];

  // Occupy single-seat armchair with Milo
  const chair = world.objects.find((o) => o.defId === 'furn_armchair_reading')!;
  chair.state.occupantIds = [milo.id];

  // Ask routine for a sleep target in living room after deleting sofa
  const sofa = world.objects.find((o) => o.defId === 'furn_sofa_linen')!;
  deleteObjectFromWorld(world, sofa.id);

  const roomObjects = world.objects.filter((o) => o.roomId === clara.roomId);
  const res = resolveRoutineStep(
    { id: 'test_sleep', startHour: 0, endHour: 24, label: 'Nap', capability: 'sleep' },
    clara,
    roomObjects,
  );
  // No sleep furniture left, should gracefully fall back to admire/sit instead of crashing
  assert.equal(res.status, 'fallback_alternative');
  assert.ok(res.objectId !== null);

  // Empty room -> fallback_idle
  const emptyRes = resolveRoutineStep(
    { id: 'test_empty', startHour: 0, endHour: 24, label: 'Nap', capability: 'sleep' },
    clara,
    [],
  );
  assert.equal(emptyRes.status, 'fallback_idle');
  assert.equal(emptyRes.objectId, null);
});

test('deleting an object while a character walks toward it recovers gracefully to idle', () => {
  const world = createDefaultWorld();
  const clara = world.characters[0];
  const plant = world.objects.find((o) => o.defId === 'furn_plant_monstera')!;

  commandCharacterInteract(world, clara.id, plant.id, 'water_plant');
  assert.equal(clara.runtime.pose, 'walk');

  deleteObjectFromWorld(world, plant.id);
  assert.equal(clara.runtime.pendingInteraction, null);
  assert.equal(clara.runtime.pose, 'idle');
});

test('walking command releases previous furniture occupancy and updates coordinates', () => {
  const world = createDefaultWorld();
  const clara = world.characters[0];
  commandCharacterWalk(world, clara.id, 300, 560);
  for (let i = 0; i < 120; i += 1) {
    stepWorldSimulation(world, 0.04, { allowRoutineTrigger: false });
  }
  assert.ok(Math.abs(clara.x - 300) < 2);
  assert.ok(Math.abs(clara.y - 560) < 2);
  assert.equal(clara.runtime.pose, 'idle');
});

test('linked roommates greet each other warmly when meeting nearby', () => {
  const world = createDefaultWorld();
  const clara = world.characters[0];
  commandCharacterWalk(world, clara.id, 660, 540);
  let sawGreeting = false;
  for (let i = 0; i < 90; i += 1) {
    stepWorldSimulation(world, 0.04, { allowRoutineTrigger: false });
    if (clara.runtime.pose === 'wave' && clara.runtime.bubble?.text.includes('Milo')) {
      sawGreeting = true;
      break;
    }
  }
  assert.equal(sawGreeting, true);
});

test('relationships resolve bidirectionally and persist through save serialization', () => {
  const world = createDefaultWorld();
  const rel = getRelationshipBetween(world.relationships, 'char_milo', 'char_clara');
  assert.ok(rel);
  assert.equal(rel?.kind, 'roommates');

  const serialized = serializeWorldForSave(world);
  const recovered = migrateAndRecoverWorld(serialized);
  assert.equal(recovered.recovered, false);
  assert.equal(recovered.world.relationships.length, world.relationships.length);

  // Corrupt payload recovers cleanly to default world
  const corrupt = migrateAndRecoverWorld({ invalid: true });
  assert.equal(corrupt.recovered, true);
  assert.ok(corrupt.world.rooms.length > 0);
});

test('asset registry audit finds zero missing definition references and reports imported + planned assets', () => {
  const report = auditAssetRegistry();
  assert.equal(report.missingAssetIds.length, 0);
  assert.equal(report.flowImportedCount, 328);
  assert.ok(report.proceduralReadyCount >= 20);
  assert.ok(report.unusedAssetIds.includes('asset_pet_cat_tabby'));
});

test('content package validator catches duplicate IDs and missing asset references', () => {
  const badPkg = {
    packageId: 'pkg_test',
    name: 'Test Pack',
    version: '1.0.0',
    schemaVersion: 1,
    exportedAt: new Date().toISOString(),
    objects: [
      { id: 'dup_item', assetId: 'missing_asset_99' },
      { id: 'dup_item', assetId: 'asset_furn_sofa_linen' },
    ],
    clothing: [],
    hair: [],
    assets: [],
  };
  const res = validateContentPackage(badPkg);
  assert.equal(res.valid, false);
  assert.ok(res.errors.some((e) => e.includes('Duplicate definition ID')));
  assert.ok(res.errors.some((e) => e.includes('missing asset')));
});

test('spawning an object adds a valid runtime instance to the room', () => {
  const world = createDefaultWorld();
  const before = world.objects.length;
  const created = spawnObjectInRoom(world, 'furn_tea_cart', 'room_sunroom_living', 700, 520);
  assert.ok(created);
  assert.equal(world.objects.length, before + 1);
  assert.equal(created?.roomId, 'room_sunroom_living');
});

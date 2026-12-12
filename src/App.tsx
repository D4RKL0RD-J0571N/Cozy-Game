import {
  BookHeart,
  Clock,
  FolderKanban,
  Home,
  Paintbrush,
  Pause,
  Play,
  Sparkles,
  Users,
  Volume2,
  VolumeX,
  Wrench,
} from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { CharacterStudioModal } from './components/CharacterStudioModal';
import { DecoratePanel } from './components/DecoratePanel';
import { DeveloperWorkbench } from './components/DeveloperWorkbench';
import { NineSlicePanel } from './components/NineSlicePanel';
import { StoryStudioModal } from './components/StoryStudioModal';
import { TitleScreenOverlay } from './components/TitleScreenOverlay';
import { WorldsModal } from './components/WorldsModal';
import { createDefaultCharacter, createDefaultWorld } from './domain/defaultWorld';
import { OBJECT_DEF_MAP } from './domain/definitions';
import {
  cloneObjectsSnapshot,
  commandCharacterInteract,
  commandCharacterWalk,
  createDomainEvent,
  deleteObjectFromWorld,
  duplicateObjectInRoom,
  formatTimeOfDay,
  spawnObjectInRoom,
  stepWorldSimulation,
} from './domain/simulation';
import type {
  AnchorOverride,
  CapabilityId,
  CharacterInstance,
  CharacterPose,
  DebugOverlayFlags,
  DomainEvent,
  ObjectInstance,
  RelationshipConfig,
  WorldSaveData,
  WorldSummary,
} from './domain/types';
import {
  clampObjectPlacement,
  discoverObjectActions,
} from './domain/validation';
import {
  SceneParticlePool,
  computeViewportTransform,
  hitTestCharacter,
  hitTestObject,
  renderCutawayScene,
  screenToWorld,
  worldToScreen,
  type ViewportTransform,
} from './engine/SceneRenderer';
import { soundEngine } from './engine/soundEffects';
import {
  deleteWorld as deletePersistedWorld,
  listWorldSummaries,
  loadInitialOrDefaultWorld,
  loadWorld,
  migrateAndRecoverWorld,
  saveWorld,
  serializeWorldForSave,
} from './persistence/worldStore';

type AppState = 'title' | 'playing' | 'paused';
type ActiveModal = 'none' | 'characters' | 'wardrobe' | 'stories' | 'worlds';

const DEFAULT_DEBUG_FLAGS: DebugOverlayFlags = {
  showAnchors: false,
  showHitboxes: false,
  showInteractionPoints: false,
  showDepthLines: false,
  showWalkBounds: false,
  showIds: false,
};

export default function App() {
  const autostart =
    typeof window !== 'undefined' &&
    new URLSearchParams(window.location.search).get('autostart') === '1';

  const [appState, setAppState] = useState<AppState>(autostart ? 'playing' : 'title');
  const [playMode, setPlayMode] = useState<'play' | 'decorate'>('play');
  const [activeModal, setActiveModal] = useState<ActiveModal>('none');
  const [workbenchOpen, setWorkbenchOpen] = useState(false);
  const [muted, setMuted] = useState(false);
  const [simPaused, setSimPaused] = useState(false);

  // Domain world stored in ref for zero-jank 60fps Canvas loop; discrete uiTick syncs React HUD.
  const worldRef = useRef<WorldSaveData>(createDefaultWorld());
  const [, setUiTick] = useState(0);
  const bumpUi = useCallback(() => setUiTick((n) => n + 1), []);

  const [selectedObjectId, setSelectedObjectId] = useState<string | null>(null);
  const [popoverScreenPos, setPopoverScreenPos] = useState<{ x: number; y: number } | null>(null);
  const [worldsList, setWorldsList] = useState<WorldSummary[]>([]);
  const [debugFlags, setDebugFlags] = useState<DebugOverlayFlags>(DEFAULT_DEBUG_FLAGS);
  const [eventLog, setEventLog] = useState<DomainEvent[]>([]);
  const [historyState, setHistoryState] = useState<{
    past: ObjectInstance[][];
    future: ObjectInstance[][];
  }>({ past: [], future: [] });

  // Canvas & interaction refs
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const vpRef = useRef<ViewportTransform>({
    scale: 1,
    offsetX: 0,
    offsetY: 0,
    width: 1200,
    height: 700,
  });
  const particlesRef = useRef(new SceneParticlePool());
  const hoveredObjectIdRef = useRef<string | null>(null);
  const draggingRef = useRef<{
    objectId: string;
    offsetX: number;
    offsetY: number;
    moved: boolean;
  } | null>(null);

  // Sync latest React UI flags into refs so the RAF loop never restarts
  const appStateRef = useRef(appState);
  appStateRef.current = appState;
  const playModeRef = useRef(playMode);
  playModeRef.current = playMode;
  const selectedObjRef = useRef(selectedObjectId);
  selectedObjRef.current = selectedObjectId;
  const simPausedRef = useRef(simPaused);
  simPausedRef.current = simPaused;
  const debugFlagsRef = useRef(debugFlags);
  debugFlagsRef.current = debugFlags;
  const workbenchOpenRef = useRef(workbenchOpen);
  workbenchOpenRef.current = workbenchOpen;

  const pushEvents = useCallback((evts: DomainEvent[]) => {
    if (evts.length === 0) return;
    setEventLog((prev) => [...evts, ...prev].slice(0, 60));
  }, []);

  const refreshWorldList = useCallback(async () => {
    const list = await listWorldSummaries();
    setWorldsList(list);
  }, []);

  const persistNow = useCallback(async () => {
    await saveWorld(worldRef.current);
    await refreshWorldList();
  }, [refreshWorldList]);

  const recordUndoSnapshot = useCallback(() => {
    const snap = cloneObjectsSnapshot(worldRef.current.objects);
    setHistoryState((prev) => ({
      past: [...prev.past.slice(-19), snap],
      future: [],
    }));
  }, []);

  // Mirror game state to document.body.dataset.state for testability & shell contract
  useEffect(() => {
    document.body.dataset.state = appState;
  }, [appState]);

  // Initial IndexedDB load
  useEffect(() => {
    let active = true;
    loadInitialOrDefaultWorld().then((loaded) => {
      if (!active) return;
      worldRef.current = loaded;
      refreshWorldList();
      bumpUi();
    });
    return () => {
      active = false;
    };
  }, [bumpUi, refreshWorldList]);

  // Auto-save debounce timer every 6s while playing
  useEffect(() => {
    const timer = window.setInterval(() => {
      if (appStateRef.current === 'playing') {
        saveWorld(worldRef.current).catch(() => {});
      }
    }, 6000);
    return () => window.clearInterval(timer);
  }, []);

  // Start / Enter Room handler
  const handleStartGame = useCallback(() => {
    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }
    document.body.dataset.state = 'playing';
    setAppState('playing');
    soundEngine.playCozyChime();
  }, []);

  // Global keyboard shortcuts (Enter/Space on Title, Escape/P Pause, M Mute, Arrows/WASD nudge)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const inInput =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT');
      if (inInput) return;

      if (appStateRef.current === 'title' && (e.key === 'Enter' || e.key === ' ')) {
        e.preventDefault();
        handleStartGame();
        return;
      }

      if (e.key === 'Escape') {
        if (activeModal !== 'none') {
          setActiveModal('none');
          return;
        }
        if (selectedObjRef.current) {
          setSelectedObjectId(null);
          setPopoverScreenPos(null);
          return;
        }
        if (appStateRef.current === 'playing') {
          setAppState('paused');
        } else if (appStateRef.current === 'paused') {
          setAppState('playing');
        }
        return;
      }

      if (appStateRef.current !== 'playing') return;

      if (e.key === 'p' || e.key === 'P') {
        setAppState('paused');
      } else if (e.key === 'm' || e.key === 'M') {
        setMuted((prev) => {
          soundEngine.muted = !prev;
          return !prev;
        });
      } else if (
        e.key === 'ArrowRight' ||
        e.key === 'ArrowLeft' ||
        e.key === 'ArrowUp' ||
        e.key === 'ArrowDown' ||
        e.key === 'd' ||
        e.key === 'a' ||
        e.key === 'w' ||
        e.key === 's'
      ) {
        const w = worldRef.current;
        const activeChar = w.characters.find((c) => c.id === w.activeCharacterId);
        if (!activeChar) return;
        const step = 64;
        const dx =
          e.key === 'ArrowRight' || e.key === 'd'
            ? step
            : e.key === 'ArrowLeft' || e.key === 'a'
              ? -step
              : 0;
        const dy =
          e.key === 'ArrowDown' || e.key === 's'
            ? step * 0.6
            : e.key === 'ArrowUp' || e.key === 'w'
              ? -step * 0.6
              : 0;
        if (dx !== 0 || dy !== 0) {
          commandCharacterWalk(w, activeChar.id, activeChar.x + dx, activeChar.y + dy);
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeModal, handleStartGame]);

  // Isolated 60fps Canvas Loop (mounts once!)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.max(1, Math.round(rect.width * dpr));
      canvas.height = Math.max(1, Math.round(rect.height * dpr));
    };

    resize();
    const ro = new ResizeObserver(resize);
    if (canvas.parentElement) ro.observe(canvas.parentElement);

    let rafId = 0;
    let timeoutId = 0;
    let cancelled = false;
    let lastNow = performance.now();
    let lastHudSig = '';

    const scheduleNext = () => {
      if (cancelled) return;
      timeoutId = window.setTimeout(() => {
        if (!cancelled) {
          rafId = requestAnimationFrame(frame);
        }
      }, 22);
    };

    const frame = (now: number) => {
      if (cancelled) return;
      const rawDt = (now - lastNow) * 0.001;
      lastNow = now;
      const dt = Math.min(Math.max(rawDt, 0), 0.05);

      const world = worldRef.current;
      const room = world.rooms.find((r) => r.id === world.activeRoomId) ?? world.rooms[0];

      if (appStateRef.current !== 'paused' && !simPausedRef.current) {
        const tick = stepWorldSimulation(world, dt, {
          allowRoutineTrigger: appStateRef.current === 'playing',
        });

        for (const burst of tick.particleBursts) {
          particlesRef.current.emitBurst(burst.x, burst.y, burst.kind, 7);
        }

        if (tick.events.length > 0) {
          pushEvents(tick.events);
        }

        if (tick.openWardrobeForCharId && appStateRef.current === 'playing') {
          world.activeCharacterId = tick.openWardrobeForCharId;
          setActiveModal('wardrobe');
          bumpUi();
        }
      }

      particlesRef.current.update(dt);

      // Update viewport & render cutaway room
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const cssW = canvas.width / dpr;
      const cssH = canvas.height / dpr;
      const vp = computeViewportTransform(cssW, cssH, room, appStateRef.current === 'title');
      vpRef.current = vp;

      ctx.save();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      renderCutawayScene({
        ctx,
        world,
        vp,
        timeSec: now * 0.001,
        selectedObjectId: selectedObjRef.current,
        hoveredObjectId: hoveredObjectIdRef.current,
        draggingObjectId: draggingRef.current?.objectId ?? null,
        debugFlags: workbenchOpenRef.current ? debugFlagsRef.current : undefined,
        particles: particlesRef.current,
      });
      ctx.restore();

      // Update React HUD strictly on discrete integer minute or character pose changes
      if (appStateRef.current === 'playing') {
        const sig = `${Math.floor(world.timeOfDayMinutes)}|${world.characters.map((c) => `${c.roomId}:${c.runtime.pose}`).join(',')}`;
        if (sig !== lastHudSig) {
          lastHudSig = sig;
          setUiTick((n) => n + 1);
        }
      }

      scheduleNext();
    };

    rafId = requestAnimationFrame(frame);
    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      window.clearTimeout(timeoutId);
      ro.disconnect();
    };
  }, [bumpUi, pushEvents]);

  // --- CANVAS POINTER INTERACTIONS (Play Walk/Interact & Decorate Drag/Drop) ---

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (appState !== 'playing') return;
    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const { x: wx, y: wy } = screenToWorld(e.clientX, e.clientY, rect, vpRef.current);
    const world = worldRef.current;
    const room = world.rooms.find((r) => r.id === world.activeRoomId);
    if (!room) return;

    const roomObjects = world.objects.filter((o) => o.roomId === room.id);
    const roomChars = world.characters.filter((c) => c.roomId === room.id);

    if (playMode === 'decorate') {
      const hitObj = hitTestObject(roomObjects, wx, wy, world.anchorOverrides);
      if (hitObj) {
        setSelectedObjectId(hitObj.id);
        setPopoverScreenPos(null);
        if (!hitObj.config.locked) {
          recordUndoSnapshot();
          draggingRef.current = {
            objectId: hitObj.id,
            offsetX: wx - hitObj.x,
            offsetY: wy - hitObj.y,
            moved: false,
          };
          canvas.setPointerCapture(e.pointerId);
        }
        soundEngine.playSoftTap();
        bumpUi();
      } else {
        setSelectedObjectId(null);
        bumpUi();
      }
      return;
    }

    // Play Mode: 1) Character hit -> select active resident
    const hitChar = hitTestCharacter(roomChars, wx, wy);
    if (hitChar) {
      world.activeCharacterId = hitChar.id;
      setSelectedObjectId(null);
      setPopoverScreenPos(null);
      soundEngine.playSoftTap();
      bumpUi();
      return;
    }

    // Play Mode: 2) Object hit -> select & show contextual capability popover
    const hitObj = hitTestObject(roomObjects, wx, wy, world.anchorOverrides);
    if (hitObj) {
      setSelectedObjectId(hitObj.id);
      const def = OBJECT_DEF_MAP[hitObj.defId];
      const topOffset = def?.placementLayer === 'wall' ? -40 : -(def?.height ?? 80) * 0.82;
      const screenPt = worldToScreen(hitObj.x, hitObj.y + topOffset, vpRef.current);
      setPopoverScreenPos({
        x: Math.max(130, Math.min(window.innerWidth - 150, screenPt.x)),
        y: Math.max(88, Math.min(window.innerHeight - 190, screenPt.y)),
      });
      soundEngine.playSoftTap();
      bumpUi();
      return;
    }

    // Play Mode: 3) Floor click -> walk active character directly to clicked spot
    setSelectedObjectId(null);
    setPopoverScreenPos(null);
    if (wy >= room.floorTopY - 12 && wy <= room.floorBottomY + 24) {
      const activeChar = world.characters.find((c) => c.id === world.activeCharacterId);
      if (activeChar) {
        if (activeChar.roomId !== room.id) {
          activeChar.roomId = room.id;
        }
        commandCharacterWalk(world, activeChar.id, wx, wy);
        particlesRef.current.emitBurst(wx, wy, 'sparkle', 3);
        soundEngine.playSoftTap();
        bumpUi();
      }
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (appState !== 'playing') return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const { x: wx, y: wy } = screenToWorld(e.clientX, e.clientY, rect, vpRef.current);
    const world = worldRef.current;
    const room = world.rooms.find((r) => r.id === world.activeRoomId);
    if (!room) return;

    if (draggingRef.current) {
      const obj = world.objects.find((o) => o.id === draggingRef.current!.objectId);
      const def = obj ? OBJECT_DEF_MAP[obj.defId] : null;
      if (obj && def) {
        const clamped = clampObjectPlacement(
          def,
          room,
          wx - draggingRef.current.offsetX,
          wy - draggingRef.current.offsetY,
        );
        obj.x = clamped.x;
        obj.y = clamped.y;
        draggingRef.current.moved = true;
      }
      return;
    }

    const roomObjects = world.objects.filter((o) => o.roomId === room.id);
    const hitObj = hitTestObject(roomObjects, wx, wy, world.anchorOverrides);
    hoveredObjectIdRef.current = hitObj?.id ?? null;
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (draggingRef.current) {
      const moved = draggingRef.current.moved;
      draggingRef.current = null;
      try {
        canvasRef.current?.releasePointerCapture(e.pointerId);
      } catch {
        // ignore
      }
      if (moved) {
        soundEngine.playWoodPlace();
        persistNow();
        pushEvents([createDomainEvent('edit', 'Moved furniture item in room.')]);
      }
      bumpUi();
    }
  };

  // --- PLAYER & WORKBENCH HANDLERS ---

  const world = worldRef.current;
  const activeRoom = world.rooms.find((r) => r.id === world.activeRoomId) ?? world.rooms[0];
  const activeChar =
    world.characters.find((c) => c.id === world.activeCharacterId) ?? world.characters[0];
  const selectedObject = selectedObjectId
    ? world.objects.find((o) => o.id === selectedObjectId) ?? null
    : null;

  const handleExecuteInteraction = (objectId: string, capability: CapabilityId) => {
    if (!activeChar) return;
    const evt = commandCharacterInteract(worldRef.current, activeChar.id, objectId, capability);
    if (evt) pushEvents([evt]);
    soundEngine.playSwitchClick();
    setPopoverScreenPos(null);
    setSelectedObjectId(null);
    bumpUi();
  };

  const handlePlaceObject = (defId: string) => {
    recordUndoSnapshot();
    const room = activeRoom;
    const def = OBJECT_DEF_MAP[defId];
    const spawnY =
      def?.placementLayer === 'wall'
        ? 230
        : room.floorTopY + (room.floorBottomY - room.floorTopY) * 0.55;
    const placed = spawnObjectInRoom(
      worldRef.current,
      defId,
      room.id,
      room.width * 0.5 + (Math.random() - 0.5) * 140,
      spawnY,
    );
    if (placed) {
      setSelectedObjectId(placed.id);
      particlesRef.current.emitBurst(placed.x, placed.y - 30, 'sparkle', 6);
      soundEngine.playWoodPlace();
      pushEvents([createDomainEvent('edit', `Placed ${def?.name ?? defId} in ${room.name}.`)]);
      persistNow();
      bumpUi();
    }
  };

  const handleUpdateObject = (objectId: string, updater: (o: ObjectInstance) => void) => {
    const target = worldRef.current.objects.find((o) => o.id === objectId);
    if (!target) return;
    recordUndoSnapshot();
    updater(target);
    soundEngine.playSoftTap();
    persistNow();
    bumpUi();
  };

  const handleDuplicateObject = (objectId: string) => {
    recordUndoSnapshot();
    const copy = duplicateObjectInRoom(worldRef.current, objectId);
    if (copy) {
      setSelectedObjectId(copy.id);
      soundEngine.playWoodPlace();
      persistNow();
      bumpUi();
    }
  };

  const handleDeleteObject = (objectId: string) => {
    recordUndoSnapshot();
    if (deleteObjectFromWorld(worldRef.current, objectId)) {
      setSelectedObjectId(null);
      setPopoverScreenPos(null);
      soundEngine.playSoftTap();
      persistNow();
      bumpUi();
    }
  };

  const handleUndo = () => {
    if (historyState.past.length === 0) return;
    const prevSnapshot = historyState.past[historyState.past.length - 1];
    const currentSnapshot = cloneObjectsSnapshot(worldRef.current.objects);
    worldRef.current.objects = cloneObjectsSnapshot(prevSnapshot);
    setHistoryState({
      past: historyState.past.slice(0, -1),
      future: [currentSnapshot, ...historyState.future.slice(0, 19)],
    });
    setSelectedObjectId(null);
    soundEngine.playSoftTap();
    persistNow();
    bumpUi();
  };

  const handleRedo = () => {
    if (historyState.future.length === 0) return;
    const nextSnapshot = historyState.future[0];
    const currentSnapshot = cloneObjectsSnapshot(worldRef.current.objects);
    worldRef.current.objects = cloneObjectsSnapshot(nextSnapshot);
    setHistoryState({
      past: [...historyState.past, currentSnapshot],
      future: historyState.future.slice(1),
    });
    soundEngine.playSoftTap();
    persistNow();
    bumpUi();
  };

  const handleUpdateRoomStyle = (patch: { wallStyleId?: string; floorStyleId?: string }) => {
    const room = worldRef.current.rooms.find((r) => r.id === worldRef.current.activeRoomId);
    if (!room) return;
    if (patch.wallStyleId) room.wallStyleId = patch.wallStyleId;
    if (patch.floorStyleId) room.floorStyleId = patch.floorStyleId;
    soundEngine.playSoftTap();
    persistNow();
    bumpUi();
  };

  const handleUpdateCharacter = (id: string, updater: (c: CharacterInstance) => void) => {
    const char = worldRef.current.characters.find((c) => c.id === id);
    if (!char) return;
    updater(char);
    persistNow();
    bumpUi();
  };

  const handleCreateCharacter = () => {
    const count = worldRef.current.characters.length + 1;
    const newChar = createDefaultCharacter(
      `char_custom_${Date.now().toString(36)}`,
      `Friend ${count}`,
      activeRoom.id,
      540 + (count % 3) * 55,
      535,
    );
    worldRef.current.characters.push(newChar);
    worldRef.current.activeCharacterId = newChar.id;
    soundEngine.playCozyChime();
    persistNow();
    bumpUi();
  };

  const handleDuplicateCharacter = (id: string) => {
    const orig = worldRef.current.characters.find((c) => c.id === id);
    if (!orig) return;
    const copy: CharacterInstance = {
      ...orig,
      id: `char_copy_${Date.now().toString(36)}`,
      name: `${orig.name} II`,
      x: Math.min(activeRoom.width - 80, orig.x + 68),
      appearance: { ...orig.appearance },
      savedOutfits: orig.savedOutfits.map((o) => ({ ...o })),
      routine: { enabled: orig.routine.enabled, steps: orig.routine.steps.map((s) => ({ ...s })) },
      runtime: { ...orig.runtime, activeObjectId: null, targetX: null, targetY: null, pose: 'idle' },
    };
    worldRef.current.characters.push(copy);
    worldRef.current.activeCharacterId = copy.id;
    soundEngine.playCozyChime();
    persistNow();
    bumpUi();
  };

  const handleDeleteCharacter = (id: string) => {
    if (worldRef.current.characters.length <= 1) return;
    worldRef.current.characters = worldRef.current.characters.filter((c) => c.id !== id);
    worldRef.current.relationships = worldRef.current.relationships.filter(
      (r) => r.characterAId !== id && r.characterBId !== id,
    );
    if (worldRef.current.activeCharacterId === id) {
      worldRef.current.activeCharacterId = worldRef.current.characters[0].id;
    }
    persistNow();
    bumpUi();
  };

  const handleAddRelationship = (rel: Omit<RelationshipConfig, 'id'>) => {
    worldRef.current.relationships.push({
      ...rel,
      id: `rel_${Date.now().toString(36)}`,
    });
    soundEngine.playCozyChime();
    persistNow();
    bumpUi();
  };

  const handleRemoveRelationship = (id: string) => {
    worldRef.current.relationships = worldRef.current.relationships.filter((r) => r.id !== id);
    persistNow();
    bumpUi();
  };

  // Multi-world handlers
  const handleSwitchWorld = async (worldId: string) => {
    await persistNow();
    const loaded = await loadWorld(worldId);
    if (loaded) {
      worldRef.current = loaded;
      setSelectedObjectId(null);
      setPopoverScreenPos(null);
      setHistoryState({ past: [], future: [] });
      await saveWorld(loaded);
      await refreshWorldList();
      soundEngine.playCozyChime();
      bumpUi();
    }
  };

  const handleCreateWorld = async (name: string) => {
    await persistNow();
    const fresh = createDefaultWorld(`world_${Date.now().toString(36)}`, name);
    worldRef.current = fresh;
    await saveWorld(fresh);
    await refreshWorldList();
    setSelectedObjectId(null);
    soundEngine.playCozyChime();
    bumpUi();
  };

  const handleDuplicateWorld = async () => {
    const copy = serializeWorldForSave(worldRef.current);
    copy.id = `world_${Date.now().toString(36)}`;
    copy.name = `${copy.name} Copy`;
    worldRef.current = copy;
    await saveWorld(copy);
    await refreshWorldList();
    bumpUi();
  };

  const handleDeleteWorld = async (worldId: string) => {
    if (worldsList.length <= 1) return;
    await deletePersistedWorld(worldId);
    const remaining = await listWorldSummaries();
    setWorldsList(remaining);
    if (worldId === worldRef.current.id && remaining.length > 0) {
      const next = await loadWorld(remaining[0].id);
      if (next) {
        worldRef.current = next;
        await saveWorld(next);
      }
    }
    bumpUi();
  };

  const handleResetCurrentWorld = async () => {
    const fresh = createDefaultWorld(worldRef.current.id, worldRef.current.name);
    worldRef.current = fresh;
    setSelectedObjectId(null);
    setPopoverScreenPos(null);
    await saveWorld(fresh);
    await refreshWorldList();
    soundEngine.playCozyChime();
    bumpUi();
  };

  const handleExportWorldJson = () => {
    const clean = serializeWorldForSave(worldRef.current);
    const blob = new Blob([JSON.stringify(clean, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${clean.name.toLowerCase().replace(/\s+/g, '_')}_save.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportWorldJson = (jsonText: string): string | null => {
    try {
      const parsed = JSON.parse(jsonText);
      const { world: migrated, recovered } = migrateAndRecoverWorld(parsed);
      if (recovered && migrated.id === 'world_willow_cottage' && !parsed?.rooms) {
        return 'Invalid world JSON schema.';
      }
      migrated.id = `world_imp_${Date.now().toString(36)}`;
      worldRef.current = migrated;
      saveWorld(migrated).then(refreshWorldList);
      bumpUi();
      return null;
    } catch {
      return 'Could not parse JSON text.';
    }
  };

  const handleUpdateAnchorOverride = (defId: string, override: AnchorOverride | null) => {
    if (!worldRef.current.anchorOverrides) {
      worldRef.current.anchorOverrides = {};
    }
    if (override) {
      worldRef.current.anchorOverrides[defId] = override;
    } else {
      delete worldRef.current.anchorOverrides[defId];
    }
    persistNow();
    bumpUi();
  };

  const discoveredActions =
    selectedObject && activeChar && playMode === 'play'
      ? discoverObjectActions(selectedObject, activeChar)
      : [];

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#261C17]">
      {/* Isolated Full-Viewport 2D Cutaway Dollhouse Canvas */}
      <div className="absolute inset-0">
        <canvas
          ref={canvasRef}
          data-testid="meadowloom-scene-canvas"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          className={`block h-full w-full touch-none ${
            playMode === 'decorate' ? 'cursor-grab active:cursor-grabbing' : 'cursor-pointer'
          }`}
        />
      </div>

      {/* TITLE SCREEN OVERLAY */}
      {appState === 'title' && (
        <TitleScreenOverlay
          worldName={world.name}
          onStart={handleStartGame}
          onOpenWorlds={() => {
            handleStartGame();
            setActiveModal('worlds');
          }}
          onOpenWorkbench={() => {
            handleStartGame();
            setWorkbenchOpen(true);
          }}
        />
      )}

      {/* PLAYING HUD — World-matched perimeter dock leaving >=85% clear room */}
      {appState !== 'title' && (
        <div className="pointer-events-none fixed inset-0 z-10 flex flex-col justify-between p-3">
          {/* Top Perimeter Strip */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            {/* Top-Left: Room Switcher & Cozy Daylight Clock */}
            <NineSlicePanel
              family="soft_rounded"
              className="pointer-events-auto flex items-center gap-2 px-3 py-1.5"
            >
              <span className="font-display text-base font-bold text-[#3B2B23] whitespace-nowrap">
                {world.name}
              </span>
              <span aria-hidden="true" className="text-[#B8A38F]">
                ·
              </span>
              <div className="flex items-center gap-1" role="group" aria-label="Room selector">
                {world.rooms.map((r) => (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => {
                      worldRef.current.activeRoomId = r.id;
                      setSelectedObjectId(null);
                      setPopoverScreenPos(null);
                      soundEngine.playSoftTap();
                      bumpUi();
                    }}
                    className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors whitespace-nowrap ${
                      r.id === activeRoom.id
                        ? 'bg-[#6B4E3D] text-[#FFFDF9]'
                        : 'text-[#5A463B] hover:bg-[#E8DBC4]'
                    }`}
                  >
                    {r.name}
                  </button>
                ))}
              </div>
              <span aria-hidden="true" className="text-[#B8A38F]">
                ·
              </span>
              <button
                type="button"
                onClick={() => {
                  worldRef.current.clockRunning = !worldRef.current.clockRunning;
                  bumpUi();
                }}
                aria-label={world.clockRunning ? 'Pause daylight clock' : 'Resume daylight clock'}
                className="flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-semibold text-[#5A463B] hover:bg-[#E8DBC4] whitespace-nowrap"
              >
                <Clock className="h-3.5 w-3.5 text-[#C86D51]" />
                <span className="font-mono-tabular">{formatTimeOfDay(world.timeOfDayMinutes)}</span>
              </button>
            </NineSlicePanel>

            {/* Top-Right: Mode & Creative Studios Dock */}
            <NineSlicePanel
              family="soft_rounded"
              className="pointer-events-auto flex items-center gap-1.5 px-2.5 py-1.5"
            >
              <button
                type="button"
                onClick={() => {
                  setPlayMode('play');
                  setSelectedObjectId(null);
                  setPopoverScreenPos(null);
                }}
                className={`flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                  playMode === 'play'
                    ? 'bg-[#6C8B67] text-[#FFFDF9]'
                    : 'text-[#5A463B] hover:bg-[#E8DBC4]'
                }`}
              >
                <Play className="h-3.5 w-3.5" />
                Play
              </button>
              <button
                type="button"
                onClick={() => {
                  setPlayMode('decorate');
                  setPopoverScreenPos(null);
                }}
                className={`flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                  playMode === 'decorate'
                    ? 'bg-[#C86D51] text-[#FFFDF9]'
                    : 'text-[#5A463B] hover:bg-[#E8DBC4]'
                }`}
              >
                <Paintbrush className="h-3.5 w-3.5" />
                Decorate
              </button>

              <span aria-hidden="true" className="mx-0.5 h-5 w-px bg-[#D9C7B0]" />

              <button
                type="button"
                onClick={() => setActiveModal('characters')}
                className="flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-[#3B2B23] hover:bg-[#E8DBC4] whitespace-nowrap"
              >
                <Users className="h-3.5 w-3.5 text-[#6B4E3D]" />
                Characters
              </button>
              <button
                type="button"
                onClick={() => setActiveModal('stories')}
                className="flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-[#3B2B23] hover:bg-[#E8DBC4] whitespace-nowrap"
              >
                <BookHeart className="h-3.5 w-3.5 text-[#C86D51]" />
                Stories
              </button>
              <button
                type="button"
                onClick={() => setActiveModal('worlds')}
                className="flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-[#3B2B23] hover:bg-[#E8DBC4] whitespace-nowrap"
              >
                <FolderKanban className="h-3.5 w-3.5 text-[#557699]" />
                Worlds
              </button>

              <span aria-hidden="true" className="mx-0.5 h-5 w-px bg-[#D9C7B0]" />

              <button
                type="button"
                onClick={() => setWorkbenchOpen((v) => !v)}
                aria-label="Toggle Developer Content Workbench"
                className={`flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                  workbenchOpen
                    ? 'bg-[#3B2B23] text-[#FAF6EE]'
                    : 'text-[#5A463B] hover:bg-[#E8DBC4]'
                }`}
              >
                <Wrench className="h-3.5 w-3.5" />
                Workbench
              </button>

              <button
                type="button"
                tabIndex={-1}
                onClick={(e) => {
                  e.currentTarget.blur();
                  setMuted((prev) => {
                    soundEngine.muted = !prev;
                    return !prev;
                  });
                }}
                aria-label={muted ? 'Unmute sound' : 'Mute sound'}
                className="rounded-lg p-1.5 text-[#5A463B] hover:bg-[#E8DBC4]"
              >
                {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
              </button>
              <button
                type="button"
                tabIndex={-1}
                onClick={(e) => {
                  e.currentTarget.blur();
                  setAppState('paused');
                }}
                aria-label="Open pause menu"
                className="rounded-lg p-1.5 text-[#5A463B] hover:bg-[#E8DBC4]"
              >
                <Pause className="h-4 w-4" />
              </button>
            </NineSlicePanel>
          </div>

          {/* Bottom Compact Resident Bar */}
          <div className="flex items-end justify-center">
            <NineSlicePanel
              family="soft_rounded"
              className="pointer-events-auto flex flex-wrap items-center gap-2 px-3 py-2"
            >
              {world.characters.map((c) => {
                const isSelected = c.id === activeChar?.id;
                const inThisRoom = c.roomId === activeRoom.id;
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => {
                      worldRef.current.activeCharacterId = c.id;
                      if (c.roomId !== activeRoom.id) {
                        // Bring character into current room or switch to their room
                        c.roomId = activeRoom.id;
                        c.x = 480;
                        c.y = 530;
                      }
                      soundEngine.playSoftTap();
                      bumpUi();
                    }}
                    className={`flex items-center gap-2 rounded-xl border px-3 py-1.5 text-xs transition-colors whitespace-nowrap ${
                      isSelected
                        ? 'border-[#3B2B23] bg-[#FFFDF8] font-semibold text-[#3B2B23]'
                        : 'border-[#DFD0B8] bg-[#F1E6D2] text-[#5A463B] hover:bg-[#FAF4E8]'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className="h-3.5 w-3.5 rounded-full border border-[#3B2B23]"
                      style={{ backgroundColor: c.appearance.topColor }}
                    />
                    <span>{c.name}</span>
                    <span className="text-[11px] text-[#705A4D]">
                      {inThisRoom ? c.runtime.pose : 'bring here'}
                    </span>
                  </button>
                );
              })}

              {activeChar && (
                <>
                  <span aria-hidden="true" className="mx-0.5 h-5 w-px bg-[#D9C7B0]" />
                  <button
                    type="button"
                    onClick={() => {
                      activeChar.runtime.pose = 'wave';
                      activeChar.runtime.expression = 'excited';
                      activeChar.runtime.interactionTimerSec = 2.4;
                      activeChar.runtime.bubble = {
                        icon: 'wave',
                        text: 'Hello there!',
                        ttlSec: 2.4,
                      };
                      particlesRef.current.emitBurst(activeChar.x, activeChar.y - 110, 'heart', 6);
                      soundEngine.playCozyChime();
                      bumpUi();
                    }}
                    className="flex items-center gap-1 rounded-xl border border-[#3B2B23] bg-[#D99B43] px-3 py-1.5 text-xs font-semibold text-[#2A1E17] hover:bg-[#E2AA57] whitespace-nowrap"
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    Wave
                  </button>
                </>
              )}
            </NineSlicePanel>
          </div>
        </div>
      )}

      {/* CONTEXTUAL OBJECT INTERACTION POPOVER (Play Mode) */}
      {appState === 'playing' &&
        playMode === 'play' &&
        selectedObject &&
        popoverScreenPos &&
        discoveredActions.length > 0 && (
          <div
            role="menu"
            aria-label={`Actions for ${OBJECT_DEF_MAP[selectedObject.defId]?.name ?? 'object'}`}
            style={{
              left: popoverScreenPos.x,
              top: popoverScreenPos.y,
              transform: 'translate(-50%, -100%)',
            }}
            className="pointer-events-auto fixed z-20"
          >
            <NineSlicePanel family="soft_rounded" className="min-w-[180px] p-2.5">
              <div className="mb-1.5 flex items-center justify-between gap-3 border-b border-[#DFD0B8] pb-1">
                <span className="font-display text-sm font-bold text-[#3B2B23]">
                  {OBJECT_DEF_MAP[selectedObject.defId]?.name}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedObjectId(null);
                    setPopoverScreenPos(null);
                  }}
                  aria-label="Close object actions"
                  className="text-xs text-[#705A4D] hover:text-[#3B2B23]"
                >
                  ✕
                </button>
              </div>
              <div className="flex flex-col gap-1">
                {discoveredActions.map((act) => (
                  <button
                    key={act.capability}
                    type="button"
                    role="menuitem"
                    disabled={!act.available}
                    onClick={() => handleExecuteInteraction(selectedObject.id, act.capability)}
                    className="flex items-center justify-between gap-3 rounded-lg bg-[#FFFBF3] px-3 py-1.5 text-left text-xs font-semibold text-[#3B2B23] transition-colors hover:bg-[#EFE5D3] disabled:opacity-45 whitespace-nowrap"
                  >
                    <span>{act.label}</span>
                    {act.reason && (
                      <span className="text-[10px] font-normal text-[#A8553B]">{act.reason}</span>
                    )}
                  </button>
                ))}
              </div>
            </NineSlicePanel>
          </div>
        )}

      {/* DECORATE ROOM EDITOR DRAWER */}
      {appState === 'playing' && playMode === 'decorate' && (
        <DecoratePanel
          room={activeRoom}
          selectedObject={selectedObject}
          canUndo={historyState.past.length > 0}
          canRedo={historyState.future.length > 0}
          onPlaceObject={handlePlaceObject}
          onUpdateObject={handleUpdateObject}
          onDuplicateObject={handleDuplicateObject}
          onDeleteObject={handleDeleteObject}
          onUpdateRoomStyle={handleUpdateRoomStyle}
          onUndo={handleUndo}
          onRedo={handleRedo}
          onClose={() => setPlayMode('play')}
        />
      )}

      {/* PLAYER MODALS */}
      {(activeModal === 'characters' || activeModal === 'wardrobe') && (
        <CharacterStudioModal
          characters={world.characters}
          activeCharacterId={activeChar?.id ?? ''}
          initialTab={activeModal === 'wardrobe' ? 'wardrobe' : 'identity'}
          onSelectCharacter={(id) => {
            worldRef.current.activeCharacterId = id;
            bumpUi();
          }}
          onUpdateCharacter={handleUpdateCharacter}
          onCreateCharacter={handleCreateCharacter}
          onDuplicateCharacter={handleDuplicateCharacter}
          onDeleteCharacter={handleDeleteCharacter}
          onClose={() => setActiveModal('none')}
        />
      )}

      {activeModal === 'stories' && (
        <StoryStudioModal
          characters={world.characters}
          relationships={world.relationships}
          onAddRelationship={handleAddRelationship}
          onRemoveRelationship={handleRemoveRelationship}
          onUpdateCharacter={handleUpdateCharacter}
          onClose={() => setActiveModal('none')}
        />
      )}

      {activeModal === 'worlds' && (
        <WorldsModal
          currentWorld={world}
          worlds={worldsList}
          onSwitchWorld={handleSwitchWorld}
          onCreateWorld={handleCreateWorld}
          onDuplicateWorld={handleDuplicateWorld}
          onDeleteWorld={handleDeleteWorld}
          onResetCurrentWorld={handleResetCurrentWorld}
          onExportWorldJson={handleExportWorldJson}
          onImportWorldJson={handleImportWorldJson}
          onClose={() => setActiveModal('none')}
        />
      )}

      {/* DEVELOPER CONTENT WORKBENCH */}
      {workbenchOpen && appState !== 'title' && (
        <DeveloperWorkbench
          world={world}
          simPaused={simPaused}
          debugFlags={debugFlags}
          eventLog={eventLog}
          onToggleSimPaused={() => setSimPaused((p) => !p)}
          onStepSimulation={() => {
            const res = stepWorldSimulation(worldRef.current, 0.25);
            pushEvents(res.events);
            bumpUi();
          }}
          onUpdateDebugFlags={(patch) => setDebugFlags((prev) => ({ ...prev, ...patch }))}
          onUpdateAnchorOverride={handleUpdateAnchorOverride}
          onTeleportCharacter={(charId, x, y) => {
            const c = worldRef.current.characters.find((ch) => ch.id === charId);
            if (c) {
              c.roomId = activeRoom.id;
              c.x = x;
              c.y = y;
              c.runtime.targetX = null;
              c.runtime.targetY = null;
              c.runtime.pose = 'idle';
              bumpUi();
            }
          }}
          onSetCharacterPose={(charId, pose: CharacterPose) => {
            const c = worldRef.current.characters.find((ch) => ch.id === charId);
            if (c) {
              c.runtime.pose = pose;
              c.runtime.interactionTimerSec = 8;
              bumpUi();
            }
          }}
          onResetCharacterStates={() => {
            for (const c of worldRef.current.characters) {
              c.runtime.pose = 'idle';
              c.runtime.targetX = null;
              c.runtime.targetY = null;
              c.runtime.activeObjectId = null;
              c.runtime.pendingInteraction = null;
              c.runtime.interactionTimerSec = 0;
              c.runtime.heldItemKind = 'none';
            }
            for (const o of worldRef.current.objects) {
              o.state.occupantIds = [];
            }
            bumpUi();
          }}
          onClose={() => setWorkbenchOpen(false)}
        />
      )}

      {/* PAUSE MODAL */}
      {appState === 'paused' && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Game Paused"
          className="pointer-events-auto fixed inset-0 z-50 flex items-center justify-center bg-[#261C17]/75 p-4"
        >
          <NineSlicePanel family="decorative_modal" className="w-full max-w-sm p-6 text-center">
            <h2 className="font-display text-2xl font-bold text-[#3B2B23]">Paused</h2>
            <p className="mt-1 text-xs text-[#705A4D]">
              {world.name} · {activeRoom.name}
            </p>

            <div className="mt-4 grid grid-cols-3 gap-2 rounded-xl border border-[#DFD0B8] bg-[#F4ECDC] p-3 font-mono-tabular">
              <div>
                <div className="text-lg font-bold text-[#3B2B23]">{world.characters.length}</div>
                <div className="text-[11px] text-[#705A4D]">Residents</div>
              </div>
              <div>
                <div className="text-lg font-bold text-[#3B2B23]">{world.objects.length}</div>
                <div className="text-[11px] text-[#705A4D]">Objects</div>
              </div>
              <div>
                <div className="text-lg font-bold text-[#3B2B23]">{world.relationships.length}</div>
                <div className="text-[11px] text-[#705A4D]">Links</div>
              </div>
            </div>

            <div className="mt-5 flex flex-col gap-2">
              <button
                type="button"
                onClick={() => setAppState('playing')}
                className="flex w-full items-center justify-center gap-2 rounded-xl border-2 border-[#3B2B23] bg-[#6C8B67] px-4 py-2.5 text-sm font-semibold text-[#FFFDF9] hover:bg-[#577453]"
              >
                <Play className="h-4 w-4 fill-current" />
                Resume
              </button>
              <button
                type="button"
                onClick={() => {
                  persistNow();
                  setAppState('playing');
                  setActiveModal('worlds');
                }}
                className="flex w-full items-center justify-center gap-2 rounded-xl border-2 border-[#5E4335] bg-[#F2E8D5] px-4 py-2 text-sm font-semibold text-[#3B2B23] hover:bg-[#E8DAC1]"
              >
                <FolderKanban className="h-4 w-4" />
                Worlds & Saves
              </button>
              <button
                type="button"
                onClick={() => {
                  persistNow();
                  setWorkbenchOpen(false);
                  setActiveModal('none');
                  setAppState('title');
                }}
                className="flex w-full items-center justify-center gap-2 rounded-xl border-2 border-[#5E4335] bg-[#FFFBF3] px-4 py-2 text-sm font-semibold text-[#3B2B23] hover:bg-[#EFE5D3]"
              >
                <Home className="h-4 w-4" />
                Return to Title
              </button>
            </div>
          </NineSlicePanel>
        </div>
      )}
    </div>
  );
}

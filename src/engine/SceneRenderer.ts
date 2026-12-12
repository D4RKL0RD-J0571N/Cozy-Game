import {
  FLOOR_STYLE_MAP,
  OBJECT_DEF_MAP,
  WALL_STYLE_MAP,
} from '../domain/definitions';
import type {
  CharacterInstance,
  DebugOverlayFlags,
  ObjectInstance,
  RoomInstance,
  WorldSaveData,
} from '../domain/types';
import { getEffectiveObjectMetrics } from '../domain/validation';
import { drawCharacter } from './drawCharacter';
import { drawObjectInstance } from './drawObjects';

// ============================================================================
// CUSTOM 2D CUTAWAY DOLLHOUSE SCENE RENDERER
// Zero-GC pooled particle ring buffer, Y-sorted entity depth pass, cutaway room
// backdrop with customizable walls/floors, daylight ambiance, and exact hit-test.
// ============================================================================

export interface ViewportTransform {
  scale: number;
  offsetX: number;
  offsetY: number;
  width: number;
  height: number;
}

interface PooledParticle {
  active: boolean;
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  kind: 'sparkle' | 'heart' | 'water' | 'zzz';
}

const PARTICLE_POOL_SIZE = 72;

export class SceneParticlePool {
  private pool: PooledParticle[] = [];
  private cursor = 0;

  constructor() {
    for (let i = 0; i < PARTICLE_POOL_SIZE; i += 1) {
      this.pool.push({
        active: false,
        x: 0,
        y: 0,
        vx: 0,
        vy: 0,
        life: 0,
        maxLife: 1,
        size: 6,
        kind: 'sparkle',
      });
    }
  }

  emitBurst(x: number, y: number, kind: PooledParticle['kind'], count = 6): void {
    for (let i = 0; i < count; i += 1) {
      const p = this.pool[this.cursor];
      this.cursor = (this.cursor + 1) % PARTICLE_POOL_SIZE;
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.5;
      p.active = true;
      p.x = x + (Math.random() - 0.5) * 18;
      p.y = y + (Math.random() - 0.5) * 12;
      p.vx = kind === 'zzz' ? 12 + Math.random() * 8 : Math.cos(angle) * (24 + Math.random() * 24);
      p.vy =
        kind === 'water'
          ? 28 + Math.random() * 24
          : -28 - Math.random() * 24;
      p.maxLife = kind === 'zzz' ? 1.5 : 0.85 + Math.random() * 0.35;
      p.life = p.maxLife;
      p.size = 5 + Math.random() * 4;
      p.kind = kind;
    }
  }

  update(dt: number): void {
    for (let i = 0; i < PARTICLE_POOL_SIZE; i += 1) {
      const p = this.pool[i];
      if (!p.active) continue;
      p.life -= dt;
      if (p.life <= 0) {
        p.active = false;
        continue;
      }
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      if (p.kind === 'water') {
        p.vy += 90 * dt;
      }
    }
  }

  render(ctx: CanvasRenderingContext2D): void {
    for (let i = 0; i < PARTICLE_POOL_SIZE; i += 1) {
      const p = this.pool[i];
      if (!p.active) continue;
      const alpha = Math.max(0, Math.min(1, p.life / p.maxLife));
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.translate(p.x, p.y);
      if (p.kind === 'heart') {
        ctx.fillStyle = '#D67B5A';
        ctx.beginPath();
        const s = p.size * 0.7;
        ctx.moveTo(0, s);
        ctx.bezierCurveTo(-s * 1.4, -s * 0.2, -s * 0.8, -s * 1.3, 0, -s * 0.4);
        ctx.bezierCurveTo(s * 0.8, -s * 1.3, s * 1.4, -s * 0.2, 0, s);
        ctx.fill();
      } else if (p.kind === 'water') {
        ctx.fillStyle = '#7EC4DA';
        ctx.beginPath();
        ctx.arc(0, 0, p.size * 0.55, 0, Math.PI * 2);
        ctx.fill();
      } else if (p.kind === 'zzz') {
        ctx.font = '700 13px "Fraunces", serif';
        ctx.fillStyle = '#557699';
        ctx.fillText('z', 0, 0);
      } else {
        ctx.fillStyle = '#E8B354';
        const r = p.size * 0.7;
        ctx.beginPath();
        ctx.moveTo(0, -r);
        ctx.lineTo(r * 0.3, -r * 0.3);
        ctx.lineTo(r, 0);
        ctx.lineTo(r * 0.3, r * 0.3);
        ctx.lineTo(0, r);
        ctx.lineTo(-r * 0.3, r * 0.3);
        ctx.lineTo(-r, 0);
        ctx.lineTo(-r * 0.3, -r * 0.3);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
    }
  }
}

export function computeViewportTransform(
  canvasWidth: number,
  canvasHeight: number,
  room: RoomInstance,
  isTitleMode: boolean,
): ViewportTransform {
  const padX = isTitleMode ? 24 : 36;
  const padTop = isTitleMode ? 20 : 72;
  const padBot = isTitleMode ? 36 : 92;
  const availW = Math.max(200, canvasWidth - padX * 2);
  const availH = Math.max(200, canvasHeight - padTop - padBot);
  const scale = Math.min(availW / room.width, availH / room.height);
  const drawW = room.width * scale;
  const drawH = room.height * scale;
  return {
    scale,
    offsetX: (canvasWidth - drawW) * 0.5,
    offsetY: padTop + (availH - drawH) * 0.5,
    width: canvasWidth,
    height: canvasHeight,
  };
}

export function screenToWorld(
  clientX: number,
  clientY: number,
  rect: DOMRect,
  vp: ViewportTransform,
): { x: number; y: number } {
  const sx = clientX - rect.left;
  const sy = clientY - rect.top;
  return {
    x: (sx - vp.offsetX) / vp.scale,
    y: (sy - vp.offsetY) / vp.scale,
  };
}

export function worldToScreen(
  worldX: number,
  worldY: number,
  vp: ViewportTransform,
): { x: number; y: number } {
  return {
    x: vp.offsetX + worldX * vp.scale,
    y: vp.offsetY + worldY * vp.scale,
  };
}

export function hitTestCharacter(
  chars: readonly CharacterInstance[],
  wx: number,
  wy: number,
): CharacterInstance | null {
  // Check front-most (highest Y) first
  const sorted = [...chars].sort((a, b) => b.y - a.y);
  for (const c of sorted) {
    if (wx >= c.x - 32 && wx <= c.x + 32 && wy >= c.y - 134 && wy <= c.y + 12) {
      return c;
    }
  }
  return null;
}

export function hitTestObject(
  objects: readonly ObjectInstance[],
  wx: number,
  wy: number,
  anchorOverrides?: WorldSaveData['anchorOverrides'],
): ObjectInstance | null {
  // Sort by render priority reversed (front-most floor -> wall -> floor_decor)
  const layerRank = (id: string) => {
    const def = OBJECT_DEF_MAP[id];
    if (!def) return 1;
    if (def.placementLayer === 'floor_decor') return 0;
    if (def.placementLayer === 'wall') return 1;
    return 2;
  };
  const sorted = [...objects].sort((a, b) => {
    const rankDiff = layerRank(b.defId) - layerRank(a.defId);
    if (rankDiff !== 0) return rankDiff;
    return (b.y + b.config.layerBias) - (a.y + a.config.layerBias);
  });

  for (const obj of sorted) {
    const def = OBJECT_DEF_MAP[obj.defId];
    if (!def) continue;
    const m = getEffectiveObjectMetrics(def, anchorOverrides);
    const left = obj.x - m.hitboxWidth * 0.5;
    const right = obj.x + m.hitboxWidth * 0.5;
    const top =
      def.placementLayer === 'wall' || def.placementLayer === 'floor_decor'
        ? obj.y - m.hitboxHeight * 0.5
        : obj.y - m.hitboxHeight;
    const bottom =
      def.placementLayer === 'wall' || def.placementLayer === 'floor_decor'
        ? obj.y + m.hitboxHeight * 0.5
        : obj.y + 8;

    if (wx >= left && wx <= right && wy >= top && wy <= bottom) {
      return obj;
    }
  }
  return null;
}

function drawCutawayRoomBackdrop(
  ctx: CanvasRenderingContext2D,
  room: RoomInstance,
  timeSec: number,
  timeOfDayMinutes: number,
  debugFlags?: DebugOverlayFlags,
): void {
  const wallStyle = WALL_STYLE_MAP[room.wallStyleId] ?? WALL_STYLE_MAP.wall_sunlit_cream;
  const floorStyle = FLOOR_STYLE_MAP[room.floorStyleId] ?? FLOOR_STYLE_MAP.floor_warm_oak;

  // Outer dollhouse walnut cutaway frame shadow
  ctx.save();
  ctx.fillStyle = 'rgba(20, 12, 8, 0.36)';
  ctx.beginPath();
  ctx.roundRect(-14, -10, room.width + 28, room.height + 28, 22);
  ctx.fill();

  // Handcrafted wooden cutaway casing
  ctx.fillStyle = '#5B3E2E';
  ctx.strokeStyle = '#3B2B23';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.roundRect(-12, -12, room.width + 24, room.height + 24, 18);
  ctx.fill();
  ctx.stroke();

  // Clip interior room
  ctx.beginPath();
  ctx.roundRect(0, 0, room.width, room.height, 10);
  ctx.clip();

  // --- WALL ---
  ctx.fillStyle = wallStyle.baseColor;
  ctx.fillRect(0, 0, room.width, room.floorTopY);

  if (wallStyle.pattern === 'stripe') {
    ctx.fillStyle = wallStyle.accentColor;
    for (let x = 0; x < room.width; x += 48) {
      ctx.fillRect(x, 0, 20, room.floorTopY);
    }
  } else if (wallStyle.pattern === 'tile') {
    ctx.strokeStyle = wallStyle.accentColor;
    ctx.lineWidth = 1.5;
    for (let y = 28; y < room.floorTopY; y += 36) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(room.width, y);
      ctx.stroke();
    }
    for (let x = 0; x < room.width; x += 64) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, room.floorTopY);
      ctx.stroke();
    }
  } else if (wallStyle.pattern === 'botanical') {
    ctx.fillStyle = wallStyle.accentColor;
    ctx.globalAlpha = 0.25;
    for (let row = 0; row < 4; row += 1) {
      for (let col = 0; col < 12; col += 1) {
        const bx = col * 108 + (row % 2) * 54;
        const by = 52 + row * 94;
        ctx.beginPath();
        ctx.ellipse(bx - 6, by, 8, 4, -0.5, 0, Math.PI * 2);
        ctx.ellipse(bx + 6, by - 5, 8, 4, 0.5, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.globalAlpha = 1;
  } else if (wallStyle.pattern === 'wainscot') {
    // Cozy wood wainscoting lower wall trim
    const railY = room.floorTopY - 96;
    ctx.fillStyle = wallStyle.accentColor;
    ctx.fillRect(0, railY, room.width, 96);
    ctx.strokeStyle = 'rgba(59, 43, 35, 0.2)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, railY);
    ctx.lineTo(room.width, railY);
    ctx.stroke();
    for (let x = 24; x < room.width - 24; x += 116) {
      ctx.strokeRect(x, railY + 14, 92, 66);
    }
  }

  // Crown ceiling beam & baseboard molding
  ctx.fillStyle = '#E6D8C2';
  ctx.fillRect(0, 0, room.width, 18);
  ctx.fillStyle = '#F2E7D5';
  ctx.fillRect(0, room.floorTopY - 14, room.width, 14);
  ctx.strokeStyle = '#3B2B23';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(0, room.floorTopY);
  ctx.lineTo(room.width, room.floorTopY);
  ctx.stroke();

  // --- FLOOR ---
  const floorH = room.height - room.floorTopY;
  ctx.fillStyle = floorStyle.baseColor;
  ctx.fillRect(0, room.floorTopY, room.width, floorH);

  if (floorStyle.pattern === 'oak_planks') {
    ctx.strokeStyle = floorStyle.accentColor;
    ctx.lineWidth = 1.6;
    for (let y = room.floorTopY + 26; y < room.height; y += 28) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(room.width, y);
      ctx.stroke();
      const offset = ((y - room.floorTopY) / 28) % 2 === 0 ? 0 : 90;
      for (let x = offset; x < room.width; x += 180) {
        ctx.beginPath();
        ctx.moveTo(x, y - 28);
        ctx.lineTo(x, y);
        ctx.stroke();
      }
    }
  } else if (floorStyle.pattern === 'checker_cream') {
    ctx.fillStyle = floorStyle.accentColor;
    const tileW = 54;
    const tileH = 32;
    for (let row = 0; row < 10; row += 1) {
      for (let col = 0; col < 24; col += 1) {
        if ((row + col) % 2 === 0) {
          ctx.fillRect(col * tileW, room.floorTopY + row * tileH, tileW, tileH);
        }
      }
    }
  } else if (floorStyle.pattern === 'terracotta') {
    ctx.strokeStyle = floorStyle.accentColor;
    ctx.lineWidth = 2;
    for (let y = room.floorTopY; y < room.height; y += 36) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(room.width, y);
      ctx.stroke();
    }
    for (let x = 0; x < room.width; x += 72) {
      ctx.beginPath();
      ctx.moveTo(x, room.floorTopY);
      ctx.lineTo(x, room.height);
      ctx.stroke();
    }
  } else if (floorStyle.pattern === 'herringbone') {
    ctx.strokeStyle = floorStyle.accentColor;
    ctx.lineWidth = 1.6;
    for (let x = -40; x < room.width + 40; x += 48) {
      for (let y = room.floorTopY; y < room.height; y += 24) {
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x + 24, y + 12);
        ctx.lineTo(x + 48, y);
        ctx.stroke();
      }
    }
  }

  // Soft sunlit diagonal window shafts & gently floating dust motes
  const hour = timeOfDayMinutes / 60;
  if (hour >= 7 && hour <= 19) {
    const shaftAlpha = hour >= 16 ? 0.14 : 0.1;
    ctx.fillStyle = hour >= 16 ? `rgba(255, 206, 128, ${shaftAlpha})` : `rgba(255, 248, 224, ${shaftAlpha})`;
    ctx.beginPath();
    ctx.moveTo(460, 120);
    ctx.lineTo(630, 120);
    ctx.lineTo(780, room.height);
    ctx.lineTo(520, room.height);
    ctx.closePath();
    ctx.fill();

    // Drifting sunlit motes
    ctx.fillStyle = 'rgba(255, 246, 214, 0.55)';
    for (let i = 0; i < 10; i += 1) {
      const mx = 480 + ((i * 57 + timeSec * 7) % 240);
      const my = 180 + ((i * 43 + Math.sin(timeSec + i) * 26) % 360);
      ctx.beginPath();
      ctx.arc(mx, my, 2 + (i % 2), 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Subtle floor front lip shadow
  const lipGrad = ctx.createLinearGradient(0, room.floorBottomY, 0, room.height);
  lipGrad.addColorStop(0, 'rgba(59, 43, 35, 0)');
  lipGrad.addColorStop(1, 'rgba(59, 43, 35, 0.2)');
  ctx.fillStyle = lipGrad;
  ctx.fillRect(0, room.floorBottomY, room.width, room.height - room.floorBottomY);

  // Developer walkable floor bounds debug overlay
  if (debugFlags?.showWalkBounds) {
    ctx.strokeStyle = 'rgba(16, 185, 129, 0.85)';
    ctx.lineWidth = 2;
    ctx.setLineDash([8, 6]);
    ctx.strokeRect(
      54,
      room.floorTopY + 18,
      room.width - 108,
      room.floorBottomY - room.floorTopY - 28,
    );
    ctx.setLineDash([]);
  }

  ctx.restore();
}

export interface RenderSceneParams {
  ctx: CanvasRenderingContext2D;
  world: WorldSaveData;
  vp: ViewportTransform;
  timeSec: number;
  selectedObjectId: string | null;
  hoveredObjectId: string | null;
  draggingObjectId: string | null;
  debugFlags?: DebugOverlayFlags;
  particles: SceneParticlePool;
}

export function renderCutawayScene(params: RenderSceneParams): void {
  const {
    ctx,
    world,
    vp,
    timeSec,
    selectedObjectId,
    hoveredObjectId,
    draggingObjectId,
    debugFlags,
    particles,
  } = params;

  const room = world.rooms.find((r) => r.id === world.activeRoomId) ?? world.rooms[0];
  if (!room) return;

  // Warm cozy studio surround behind cutaway dollhouse box (fast fill for low CPU)
  ctx.fillStyle = '#2F231D';
  ctx.fillRect(0, 0, vp.width, vp.height);

  ctx.save();
  ctx.translate(vp.offsetX, vp.offsetY);
  ctx.scale(vp.scale, vp.scale);

  // 1. Cutaway room architecture
  drawCutawayRoomBackdrop(ctx, room, timeSec, world.timeOfDayMinutes, debugFlags);

  const roomObjects = world.objects.filter((o) => o.roomId === room.id);
  const roomChars = world.characters.filter((c) => c.roomId === room.id);

  // 2. Wall-mounted items (windows, frames)
  for (const obj of roomObjects) {
    const def = OBJECT_DEF_MAP[obj.defId];
    if (def?.placementLayer !== 'wall') continue;
    drawObjectInstance(ctx, obj, timeSec, world.timeOfDayMinutes, {
      isSelected: obj.id === selectedObjectId,
      isHovered: obj.id === hoveredObjectId,
      isDragging: obj.id === draggingObjectId,
      debugFlags,
      anchorOverrides: world.anchorOverrides,
    });
  }

  // 3. Floor decor (rugs) beneath everything
  for (const obj of roomObjects) {
    const def = OBJECT_DEF_MAP[obj.defId];
    if (def?.placementLayer !== 'floor_decor') continue;
    drawObjectInstance(ctx, obj, timeSec, world.timeOfDayMinutes, {
      isSelected: obj.id === selectedObjectId,
      isHovered: obj.id === hoveredObjectId,
      isDragging: obj.id === draggingObjectId,
      debugFlags,
      anchorOverrides: world.anchorOverrides,
    });
  }

  // 4. Depth-sorted pass: floor furniture, props, and characters sorted by foot-anchor Y
  type RenderEntry =
    | { kind: 'obj'; sortY: number; obj: ObjectInstance }
    | { kind: 'char'; sortY: number; char: CharacterInstance };

  const drawList: RenderEntry[] = [];
  for (const obj of roomObjects) {
    const def = OBJECT_DEF_MAP[obj.defId];
    if (!def || def.placementLayer === 'wall' || def.placementLayer === 'floor_decor') continue;
    const dragBoost = obj.id === draggingObjectId ? 1000 : 0;
    drawList.push({ kind: 'obj', sortY: obj.y + obj.config.layerBias + dragBoost, obj });
  }
  for (const char of roomChars) {
    drawList.push({ kind: 'char', sortY: char.y, char });
  }
  drawList.sort((a, b) => a.sortY - b.sortY);

  for (const entry of drawList) {
    if (entry.kind === 'obj') {
      drawObjectInstance(ctx, entry.obj, timeSec, world.timeOfDayMinutes, {
        isSelected: entry.obj.id === selectedObjectId,
        isHovered: entry.obj.id === hoveredObjectId,
        isDragging: entry.obj.id === draggingObjectId,
        debugFlags,
        anchorOverrides: world.anchorOverrides,
      });
    } else {
      drawCharacter(ctx, entry.char, timeSec, {
        isSelected: entry.char.id === world.activeCharacterId,
        debugFlags,
      });
    }
  }

  // 5. Cozy evening twilight atmospheric wash (subtle warm lamp contrast)
  const hour = world.timeOfDayMinutes / 60;
  if (hour >= 19 || hour < 6) {
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(0, 0, room.width, room.height, 10);
    ctx.clip();
    ctx.fillStyle = 'rgba(38, 34, 62, 0.19)';
    ctx.fillRect(0, 0, room.width, room.height);
    ctx.restore();
  } else if (hour >= 16.5 && hour < 19) {
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(0, 0, room.width, room.height, 10);
    ctx.clip();
    ctx.fillStyle = 'rgba(232, 148, 78, 0.08)';
    ctx.fillRect(0, 0, room.width, room.height);
    ctx.restore();
  }

  // 6. Pooled interaction particles (hearts, sparkles, water drops, zzz)
  particles.render(ctx);

  ctx.restore();
}

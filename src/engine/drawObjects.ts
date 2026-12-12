import { OBJECT_DEF_MAP } from '../domain/definitions';
import type { AnchorOverride, DebugOverlayFlags, ObjectInstance } from '../domain/types';
import { getEffectiveObjectMetrics } from '../domain/validation';

// ============================================================================
// STORYBOOK GOUACHE CUTAWAY FURNITURE & PROP RENDERER
// Renders every modular object independently with variant palettes, interactive
// visual states (lit lamp, open fridge/wardrobe, drawn curtains, watered leaves),
// and optional Developer Workbench anchor/hitbox debug overlays.
// ============================================================================

const INK = '#3B2B23';

function rrect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
): void {
  const rad = Math.min(r, w * 0.5, h * 0.5);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.arcTo(x + w, y, x + w, y + h, rad);
  ctx.arcTo(x + w, y + h, x, y + h, rad);
  ctx.arcTo(x, y + h, x, y, rad);
  ctx.arcTo(x, y, x + w, y, rad);
  ctx.closePath();
}

export function drawObjectInstance(
  ctx: CanvasRenderingContext2D,
  obj: ObjectInstance,
  timeSec: number,
  timeOfDayMinutes: number,
  options?: {
    isSelected?: boolean;
    isHovered?: boolean;
    isDragging?: boolean;
    debugFlags?: DebugOverlayFlags;
    anchorOverrides?: Record<string, AnchorOverride>;
  },
): void {
  const def = OBJECT_DEF_MAP[obj.defId];
  if (!def) return;

  const variant =
    def.variants.find((v) => v.id === obj.config.variantId) ?? def.variants[0];
  const primary = variant?.primaryColor ?? '#7D9B76';
  const accent = variant?.accentColor ?? '#F3DFC1';
  const wood = variant?.woodColor ?? '#6B4E3D';
  const metrics = getEffectiveObjectMetrics(def, options?.anchorOverrides);

  ctx.save();
  ctx.translate(obj.x, obj.y);

  if (options?.isDragging) {
    ctx.translate(0, -8);
    ctx.globalAlpha = 0.92;
  }

  // Contact shadow for floor objects
  if (def.placementLayer === 'floor') {
    ctx.save();
    ctx.fillStyle = 'rgba(59, 43, 35, 0.16)';
    ctx.beginPath();
    ctx.ellipse(0, 4, def.width * 0.45, 9, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  ctx.save();
  if (obj.config.flipped) {
    ctx.scale(-1, 1);
  }

  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.4;
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  switch (def.visualKind) {
    case 'sofa': {
      // Wooden legs
      ctx.fillStyle = wood;
      rrect(ctx, -84, -14, 12, 16, 4);
      ctx.fill();
      ctx.stroke();
      rrect(ctx, 72, -14, 12, 16, 4);
      ctx.fill();
      ctx.stroke();

      // Backrest
      ctx.fillStyle = primary;
      rrect(ctx, -88, -98, 176, 62, 22);
      ctx.fill();
      ctx.stroke();

      // Cushion seams on backrest
      ctx.strokeStyle = 'rgba(59, 43, 35, 0.25)';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(0, -94);
      ctx.lineTo(0, -44);
      ctx.stroke();

      // Seat base
      ctx.strokeStyle = INK;
      ctx.lineWidth = 2.4;
      ctx.fillStyle = primary;
      rrect(ctx, -92, -48, 184, 36, 12);
      ctx.fill();
      ctx.stroke();

      // Armrests
      rrect(ctx, -96, -72, 24, 54, 12);
      ctx.fill();
      ctx.stroke();
      rrect(ctx, 72, -72, 24, 54, 12);
      ctx.fill();
      ctx.stroke();

      // Quilted throw pillows
      ctx.fillStyle = accent;
      ctx.save();
      ctx.translate(-56, -64);
      ctx.rotate(-0.14);
      rrect(ctx, -16, -15, 32, 30, 8);
      ctx.fill();
      ctx.stroke();
      ctx.restore();

      ctx.save();
      ctx.translate(58, -64);
      ctx.rotate(0.16);
      rrect(ctx, -15, -14, 30, 28, 8);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
      break;
    }

    case 'armchair': {
      ctx.fillStyle = wood;
      rrect(ctx, -38, -14, 10, 16, 3);
      ctx.fill();
      ctx.stroke();
      rrect(ctx, 28, -14, 10, 16, 3);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = primary;
      rrect(ctx, -46, -98, 92, 66, 20);
      ctx.fill();
      ctx.stroke();
      rrect(ctx, -48, -46, 96, 34, 12);
      ctx.fill();
      ctx.stroke();
      rrect(ctx, -52, -68, 18, 48, 9);
      ctx.fill();
      ctx.stroke();
      rrect(ctx, 34, -68, 18, 48, 9);
      ctx.fill();
      ctx.stroke();

      // Knitted blanket draped over arm
      ctx.fillStyle = accent;
      rrect(ctx, 30, -68, 22, 30, 6);
      ctx.fill();
      ctx.stroke();
      break;
    }

    case 'coffee_table': {
      ctx.fillStyle = wood;
      rrect(ctx, -46, -34, 10, 36, 4);
      ctx.fill();
      ctx.stroke();
      rrect(ctx, 36, -34, 10, 36, 4);
      ctx.fill();
      ctx.stroke();
      // Lower shelf
      ctx.fillStyle = primary;
      rrect(ctx, -40, -18, 80, 7, 3);
      ctx.fill();
      ctx.stroke();
      // Rounded tabletop
      rrect(ctx, -62, -46, 124, 18, 8);
      ctx.fill();
      ctx.stroke();
      // Woven runner
      ctx.fillStyle = accent;
      rrect(ctx, -26, -45, 52, 6, 3);
      ctx.fill();
      break;
    }

    case 'bookshelf': {
      ctx.fillStyle = primary;
      rrect(ctx, -56, -172, 112, 172, 10);
      ctx.fill();
      ctx.stroke();

      // Recessed shelves
      const shelfYs = [-156, -114, -72, -32];
      const bookColors = ['#C86D51', '#6C8B67', '#557699', '#D99B43', '#8C667E', '#E3C99F'];
      shelfYs.forEach((sy, sIdx) => {
        ctx.fillStyle = '#4A3327';
        ctx.fillRect(-46, sy, 92, 30);
        ctx.strokeStyle = INK;
        ctx.lineWidth = 1.6;
        ctx.strokeRect(-46, sy, 92, 30);

        // Books per shelf
        let bx = -42;
        for (let b = 0; b < 6; b += 1) {
          const bw = 9 + ((sIdx + b) % 3) * 2.5;
          const bh = 20 + ((sIdx * 2 + b) % 3) * 3;
          ctx.fillStyle = bookColors[(sIdx * 3 + b) % bookColors.length];
          rrect(ctx, bx, sy + (30 - bh), bw, bh, 2);
          ctx.fill();
          ctx.stroke();
          bx += bw + 2.2;
        }
      });
      break;
    }

    case 'wardrobe': {
      ctx.fillStyle = primary;
      rrect(ctx, -58, -178, 116, 174, 12);
      ctx.fill();
      ctx.stroke();
      // Legs
      ctx.fillStyle = wood;
      rrect(ctx, -48, -8, 12, 10, 3);
      ctx.fill();
      ctx.stroke();
      rrect(ctx, 36, -8, 12, 10, 3);
      ctx.fill();
      ctx.stroke();

      if (obj.state.isOpen) {
        // Interior hanging clothes visible when opened!
        ctx.fillStyle = '#5B3F2E';
        ctx.fillRect(-46, -162, 92, 140);
        // Rod
        ctx.strokeStyle = '#D9A74A';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(-44, -142);
        ctx.lineTo(44, -142);
        ctx.stroke();
        // Hanging shirts
        const hangColors = ['#C86D51', '#6C8B67', '#FAF2E4', '#557699'];
        hangColors.forEach((hc, idx) => {
          ctx.fillStyle = hc;
          ctx.strokeStyle = INK;
          ctx.lineWidth = 1.8;
          rrect(ctx, -36 + idx * 19, -138, 15, 42, 4);
          ctx.fill();
          ctx.stroke();
        });
        // Open doors swung outward
        ctx.fillStyle = primary;
        rrect(ctx, -78, -172, 26, 158, 6);
        ctx.fill();
        ctx.stroke();
        rrect(ctx, 52, -172, 26, 158, 6);
        ctx.fill();
        ctx.stroke();
      } else {
        // Closed paneled doors
        ctx.strokeStyle = INK;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(0, -168);
        ctx.lineTo(0, -12);
        ctx.stroke();
        ctx.strokeStyle = wood;
        ctx.strokeRect(-46, -158, 36, 132);
        ctx.strokeRect(10, -158, 36, 132);
        // Brass knobs
        ctx.fillStyle = accent;
        ctx.strokeStyle = INK;
        ctx.beginPath();
        ctx.arc(-8, -90, 4, 0, Math.PI * 2);
        ctx.arc(8, -90, 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
      break;
    }

    case 'fridge': {
      ctx.fillStyle = primary;
      rrect(ctx, -48, -168, 96, 166, 18);
      ctx.fill();
      ctx.stroke();

      if (obj.state.isOpen) {
        ctx.fillStyle = '#FFFDF7';
        rrect(ctx, -38, -154, 76, 140, 8);
        ctx.fill();
        ctx.stroke();
        // Shelves with colorful jars & fruit
        for (const sy of [-114, -74, -36]) {
          ctx.strokeStyle = '#C7D3D9';
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.moveTo(-34, sy);
          ctx.lineTo(34, sy);
          ctx.stroke();
        }
        // Jam jars & apples
        ctx.strokeStyle = INK;
        ctx.lineWidth = 1.6;
        ctx.fillStyle = '#C86D51';
        rrect(ctx, -26, -134, 14, 18, 4);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#7D9B76';
        rrect(ctx, -4, -138, 16, 22, 4);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#D99B43';
        ctx.beginPath();
        ctx.arc(20, -84, 8, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#FAF2E4';
        rrect(ctx, -24, -96, 18, 20, 4);
        ctx.fill();
        ctx.stroke();
        // Open door
        ctx.fillStyle = primary;
        rrect(ctx, 44, -162, 24, 152, 8);
        ctx.fill();
        ctx.stroke();
      } else {
        // Freezer divider
        ctx.beginPath();
        ctx.moveTo(-47, -110);
        ctx.lineTo(47, -110);
        ctx.stroke();
        // Retro chrome/brass handles
        ctx.fillStyle = accent;
        rrect(ctx, -34, -142, 8, 22, 4);
        ctx.fill();
        ctx.stroke();
        rrect(ctx, -34, -94, 8, 34, 4);
        ctx.fill();
        ctx.stroke();
      }
      break;
    }

    case 'tea_cart': {
      // Wheels
      ctx.fillStyle = wood;
      ctx.beginPath();
      ctx.arc(-36, -6, 9, 0, Math.PI * 2);
      ctx.arc(36, -6, 9, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      // Frame & shelves
      ctx.fillStyle = primary;
      rrect(ctx, -48, -68, 96, 12, 5);
      ctx.fill();
      ctx.stroke();
      rrect(ctx, -44, -30, 88, 10, 4);
      ctx.fill();
      ctx.stroke();
      ctx.strokeStyle = wood;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(-40, -14);
      ctx.lineTo(-40, -80);
      ctx.lineTo(-54, -84);
      ctx.moveTo(40, -14);
      ctx.lineTo(40, -68);
      ctx.stroke();

      // Enameled Kettle + steam
      ctx.strokeStyle = INK;
      ctx.lineWidth = 2.2;
      ctx.fillStyle = accent;
      ctx.beginPath();
      ctx.arc(-14, -79, 14, Math.PI, 0);
      ctx.lineTo(0, -68);
      ctx.lineTo(-28, -68);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // Plate of scones
      ctx.fillStyle = '#FAF6EE';
      ctx.beginPath();
      ctx.ellipse(22, -70, 17, 5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#D99B43';
      ctx.beginPath();
      ctx.arc(17, -75, 6, 0, Math.PI * 2);
      ctx.arc(26, -75, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Gentle steam curl
      const steamOffset = (timeSec * 14) % 14;
      ctx.strokeStyle = 'rgba(255, 250, 240, 0.75)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(-14, -96 - steamOffset * 0.4);
      ctx.quadraticCurveTo(-19, -104 - steamOffset * 0.5, -12, -112 - steamOffset * 0.6);
      ctx.stroke();
      break;
    }

    case 'daybed': {
      ctx.fillStyle = wood;
      rrect(ctx, -92, -84, 14, 86, 6);
      ctx.fill();
      ctx.stroke();
      rrect(ctx, 78, -84, 14, 86, 6);
      ctx.fill();
      ctx.stroke();
      // Mattress
      ctx.fillStyle = '#FAF6EE';
      rrect(ctx, -82, -52, 164, 34, 10);
      ctx.fill();
      ctx.stroke();
      // Patchwork quilt draped over
      ctx.fillStyle = primary;
      rrect(ctx, -36, -54, 118, 38, 10);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = accent;
      ctx.fillRect(-16, -50, 26, 30);
      ctx.fillRect(36, -50, 26, 30);
      // Plump pillow
      ctx.fillStyle = '#FFF9EE';
      ctx.beginPath();
      ctx.ellipse(-56, -58, 22, 12, -0.1, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      break;
    }

    case 'floor_lamp': {
      // Warm radial light halo when lit!
      if (obj.state.isLit) {
        const grad = ctx.createRadialGradient(0, -126, 8, 0, -112, 150);
        grad.addColorStop(0, 'rgba(255, 226, 152, 0.46)');
        grad.addColorStop(0.55, 'rgba(255, 212, 125, 0.16)');
        grad.addColorStop(1, 'rgba(255, 212, 125, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(0, -114, 150, 0, Math.PI * 2);
        ctx.fill();
      }
      // Base & stem
      ctx.fillStyle = wood;
      ctx.beginPath();
      ctx.ellipse(0, -4, 22, 7, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.strokeStyle = accent;
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(0, -6);
      ctx.lineTo(0, -118);
      ctx.stroke();
      ctx.strokeStyle = INK;
      ctx.lineWidth = 2.2;
      // Pleated lampshade
      ctx.fillStyle = obj.state.isLit ? '#FCE8BA' : primary;
      ctx.beginPath();
      ctx.moveTo(-22, -154);
      ctx.lineTo(22, -154);
      ctx.lineTo(34, -114);
      ctx.lineTo(-34, -114);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // Pull chain
      ctx.beginPath();
      ctx.moveTo(12, -114);
      ctx.lineTo(12, -98);
      ctx.stroke();
      ctx.fillStyle = accent;
      ctx.beginPath();
      ctx.arc(12, -96, 3.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      break;
    }

    case 'plant_monstera': {
      const sway = Math.sin(timeSec * 1.6 + obj.x * 0.01) * 2.5;
      // Leaves
      const leaves = [
        [-22 + sway, -76, -0.5, 20, 14],
        [20 + sway, -82, 0.45, 21, 14],
        [-4 + sway * 0.7, -96, -0.05, 22, 15],
        [-28 + sway, -56, -0.8, 17, 11],
        [26 + sway, -58, 0.75, 17, 11],
      ];
      for (const [lx, ly, rot, rx, ry] of leaves) {
        ctx.strokeStyle = '#3B5E39';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(0, -34);
        ctx.quadraticCurveTo(lx * 0.4, ly + 18, lx, ly);
        ctx.stroke();

        ctx.save();
        ctx.translate(lx, ly);
        ctx.rotate(rot);
        ctx.fillStyle = obj.state.isWatered ? '#5F945A' : primary;
        ctx.strokeStyle = INK;
        ctx.lineWidth = 2.1;
        ctx.beginPath();
        ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }
      // Terracotta pot
      ctx.fillStyle = accent;
      ctx.strokeStyle = INK;
      ctx.lineWidth = 2.3;
      ctx.beginPath();
      ctx.moveTo(-24, -36);
      ctx.lineTo(24, -36);
      ctx.lineTo(18, 0);
      ctx.lineTo(-18, 0);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      rrect(ctx, -27, -44, 54, 10, 4);
      ctx.fill();
      ctx.stroke();
      // Sparkling dew dots if watered
      if (obj.state.isWatered) {
        ctx.fillStyle = '#9ED8EB';
        ctx.beginPath();
        ctx.arc(-14 + sway, -74, 3, 0, Math.PI * 2);
        ctx.arc(16 + sway, -80, 2.8, 0, Math.PI * 2);
        ctx.fill();
      }
      break;
    }

    case 'rug': {
      ctx.fillStyle = primary;
      ctx.beginPath();
      ctx.ellipse(0, 0, 136, 36, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.strokeStyle = accent;
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.ellipse(0, 0, 114, 27, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = wood;
      ctx.lineWidth = 3;
      ctx.setLineDash([8, 6]);
      ctx.beginPath();
      ctx.ellipse(0, 0, 82, 18, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
      break;
    }

    case 'window_arch': {
      const hour = timeOfDayMinutes / 60;
      const skyTop =
        hour < 7 || hour >= 20
          ? '#32425C'
          : hour >= 17
            ? '#E69F6E'
            : '#A5CBE0';
      const skyBot =
        hour < 7 || hour >= 20
          ? '#52627E'
          : hour >= 17
            ? '#F6D49F'
            : '#E5F2EC';

      // Arched sky pane
      const grad = ctx.createLinearGradient(0, -78, 0, 74);
      grad.addColorStop(0, skyTop);
      grad.addColorStop(1, skyBot);
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(0, -18, 66, Math.PI, 0);
      ctx.lineTo(66, 70);
      ctx.lineTo(-66, 70);
      ctx.closePath();
      ctx.fill();

      // Distant soft meadow hills & drifting cloud
      ctx.save();
      ctx.clip();
      const cloudX = ((timeSec * 8) % 180) - 90;
      ctx.fillStyle = hour >= 20 || hour < 6 ? 'rgba(255, 245, 200, 0.7)' : 'rgba(255, 253, 246, 0.85)';
      ctx.beginPath();
      ctx.arc(cloudX, -32, 16, 0, Math.PI * 2);
      ctx.arc(cloudX + 14, -30, 12, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#89A87D';
      ctx.beginPath();
      ctx.ellipse(-28, 68, 62, 26, 0, 0, Math.PI * 2);
      ctx.ellipse(36, 72, 66, 30, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Frame mullions
      ctx.strokeStyle = primary;
      ctx.lineWidth = 8;
      ctx.beginPath();
      ctx.arc(0, -18, 66, Math.PI, 0);
      ctx.lineTo(66, 70);
      ctx.lineTo(-66, 70);
      ctx.closePath();
      ctx.stroke();

      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(0, -84);
      ctx.lineTo(0, 70);
      ctx.moveTo(-66, 8);
      ctx.lineTo(66, 8);
      ctx.stroke();

      // Ink frame outline
      ctx.strokeStyle = INK;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.arc(0, -18, 70, Math.PI, 0);
      ctx.lineTo(70, 74);
      ctx.lineTo(-70, 74);
      ctx.closePath();
      ctx.stroke();

      // Linen curtains
      ctx.fillStyle = accent;
      if (obj.state.curtainOpen) {
        // Tied back on left & right
        rrect(ctx, -84, -74, 24, 152, 8);
        ctx.fill();
        ctx.stroke();
        rrect(ctx, 60, -74, 24, 152, 8);
        ctx.fill();
        ctx.stroke();
      } else {
        // Drawn cozy closed
        rrect(ctx, -78, -74, 76, 152, 6);
        ctx.fill();
        ctx.stroke();
        rrect(ctx, 2, -74, 76, 152, 6);
        ctx.fill();
        ctx.stroke();
      }

      // Windowsill
      ctx.fillStyle = wood;
      rrect(ctx, -78, 70, 156, 12, 4);
      ctx.fill();
      ctx.stroke();
      break;
    }

    case 'art_frame': {
      ctx.fillStyle = wood;
      rrect(ctx, -46, -54, 92, 108, 6);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = primary;
      rrect(ctx, -36, -44, 72, 88, 3);
      ctx.fill();
      ctx.stroke();
      // Gouache botanical stem
      ctx.strokeStyle = accent;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(0, 32);
      ctx.quadraticCurveTo(-6, 0, 4, -28);
      ctx.stroke();
      ctx.fillStyle = accent;
      ctx.beginPath();
      ctx.ellipse(-10, 6, 10, 5, -0.5, 0, Math.PI * 2);
      ctx.ellipse(12, -8, 10, 5, 0.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#D99B43';
      ctx.beginPath();
      ctx.arc(4, -26, 7, 0, Math.PI * 2);
      ctx.fill();
      break;
    }

    case 'teacup': {
      ctx.fillStyle = accent;
      ctx.beginPath();
      ctx.ellipse(0, -3, 16, 5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = primary;
      rrect(ctx, -10, -21, 20, 18, 5);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(10, -12, 5, -Math.PI * 0.5, Math.PI * 0.5);
      ctx.stroke();
      break;
    }

    case 'storybook': {
      ctx.fillStyle = primary;
      rrect(ctx, -20, -18, 40, 16, 4);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#FAF6EE';
      ctx.fillRect(-16, -12, 32, 6);
      ctx.fillStyle = accent;
      ctx.fillRect(-6, -17, 12, 4);
      break;
    }

    default: {
      ctx.fillStyle = primary;
      rrect(ctx, -def.width * 0.5, -def.height, def.width, def.height, 10);
      ctx.fill();
      ctx.stroke();
      break;
    }
  }

  ctx.restore(); // end flip

  // Selection / Hover indicator
  if (options?.isSelected || options?.isHovered) {
    const topY = def.placementLayer === 'wall' || def.placementLayer === 'floor_decor'
      ? -metrics.hitboxHeight * 0.5
      : -metrics.hitboxHeight;
    ctx.save();
    ctx.strokeStyle = options.isSelected ? '#C86D51' : 'rgba(217, 155, 67, 0.8)';
    ctx.lineWidth = options.isSelected ? 2.6 : 2;
    ctx.setLineDash([7, 4]);
    rrect(
      ctx,
      -metrics.hitboxWidth * 0.5 - 4,
      topY - 4,
      metrics.hitboxWidth + 8,
      metrics.hitboxHeight + 8,
      12,
    );
    ctx.stroke();
    ctx.restore();
  }

  // --- DEVELOPER WORKBENCH DEBUG OVERLAYS ---
  if (options?.debugFlags) {
    const dbg = options.debugFlags;
    const topY = def.placementLayer === 'wall' || def.placementLayer === 'floor_decor'
      ? -metrics.hitboxHeight * 0.5
      : -metrics.hitboxHeight;

    if (dbg.showHitboxes) {
      ctx.strokeStyle = 'rgba(225, 29, 72, 0.85)';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(
        -metrics.hitboxWidth * 0.5,
        topY,
        metrics.hitboxWidth,
        metrics.hitboxHeight,
      );
    }

    if (dbg.showAnchors) {
      ctx.fillStyle = '#E11D48';
      ctx.beginPath();
      ctx.arc(0, 0, 4.5, 0, Math.PI * 2);
      ctx.fill();
    }

    if (dbg.showInteractionPoints) {
      const ix = obj.config.flipped ? -metrics.interactionOffsetX : metrics.interactionOffsetX;
      const iy = metrics.interactionOffsetY;
      ctx.strokeStyle = '#059669';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(ix, iy);
      ctx.stroke();
      ctx.fillStyle = '#10B981';
      ctx.beginPath();
      ctx.arc(ix, iy, 5, 0, Math.PI * 2);
      ctx.fill();
    }

    if (dbg.showDepthLines) {
      ctx.strokeStyle = 'rgba(180, 83, 9, 0.7)';
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.moveTo(-def.width * 0.45, 0);
      ctx.lineTo(def.width * 0.45, 0);
      ctx.stroke();
    }

    if (dbg.showIds) {
      ctx.font = '600 10px "JetBrains Mono", monospace';
      const label = def.id;
      const w = ctx.measureText(label).width + 10;
      ctx.fillStyle = 'rgba(35, 29, 26, 0.86)';
      ctx.fillRect(-w * 0.5, topY - 18, w, 15);
      ctx.fillStyle = '#FAF6EE';
      ctx.textAlign = 'center';
      ctx.fillText(label, 0, topY - 7);
    }
  }

  ctx.restore();
}

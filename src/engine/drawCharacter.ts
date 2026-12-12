import { BODY_DEF_MAP, CLOTHING_DEF_MAP, HAIR_DEF_MAP } from '../domain/definitions';
import type { CharacterInstance, DebugOverlayFlags } from '../domain/types';

// ============================================================================
// LAYERED STORYBOOK GOUACHE CHARACTER RENDERER
// Implements the exact 12-layer compositional character pipeline:
//  1. Soft contact shadow        7. Shoes
//  2. Rear hair                  8. Main clothing (bottom + top)
//  3. Back arm                   9. Head & expressive face (eyes/brows/mouth/blush)
//  4. Body silhouette           10. Front hair
//  5. Legs                      11. Front accessories (glasses/beret/scarf/bow)
//  6. Front arm                 12. Held objects (teacup/storybook/cookie)
// ============================================================================

const INK = '#3B2B23';

function roundedRectPath(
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

export function drawCharacter(
  ctx: CanvasRenderingContext2D,
  char: CharacterInstance,
  timeSec: number,
  options?: {
    isSelected?: boolean;
    debugFlags?: DebugOverlayFlags;
    overrideScale?: number;
  },
): void {
  const { appearance, runtime } = char;
  const body = BODY_DEF_MAP[appearance.bodyId] ?? BODY_DEF_MAP.body_standard;
  const hair = HAIR_DEF_MAP[appearance.hairId];
  const topDef = CLOTHING_DEF_MAP[appearance.topId];
  const botDef = CLOTHING_DEF_MAP[appearance.bottomId];
  const shoeDef = CLOTHING_DEF_MAP[appearance.shoesId];
  const accDef = appearance.accessoryId ? CLOTHING_DEF_MAP[appearance.accessoryId] : null;

  const scale = options?.overrideScale ?? 1;
  const hScale = body.heightScale;
  const wScale = body.widthScale;
  const headScale = body.headScale;

  // Motion phases
  const isWalking = runtime.pose === 'walk';
  const isSitting = runtime.pose === 'sit';
  const isSleeping = runtime.pose === 'sleep';
  const isWaving = runtime.pose === 'wave';
  const isReading = runtime.pose === 'read';
  const isDrinking = runtime.pose === 'drink';
  const isWatering = runtime.pose === 'water';

  const walkPhase = runtime.walkDistance * 0.14;
  const breathe = Math.sin(timeSec * 2.4 + char.x * 0.02) * 1.4;
  const walkBob = isWalking ? Math.abs(Math.sin(walkPhase)) * 4.5 : 0;
  const legSwing = isWalking ? Math.sin(walkPhase) * 9 : 0;
  const armSwing = isWalking ? Math.sin(walkPhase + Math.PI) * 10 : 0;

  ctx.save();
  ctx.translate(char.x, char.y);
  ctx.scale(scale, scale);

  // 0. Soft contact shadow on floor
  ctx.save();
  ctx.fillStyle = 'rgba(59, 43, 35, 0.18)';
  ctx.beginPath();
  ctx.ellipse(0, 2, isSleeping ? 46 : 26 * wScale, 8, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Active character warm selection halo
  if (options?.isSelected) {
    ctx.save();
    ctx.strokeStyle = '#D99B43';
    ctx.lineWidth = 2.6;
    ctx.setLineDash([6, 4]);
    ctx.beginPath();
    ctx.ellipse(0, 2, 32 * wScale, 11, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  ctx.save();
  if (isSleeping) {
    ctx.translate(-8, -14);
    ctx.rotate(-Math.PI * 0.38 * runtime.facing);
  } else if (isSitting) {
    ctx.translate(0, 12);
  }
  ctx.scale(runtime.facing, 1);

  const hipY = body.anchors.hipY + breathe * 0.4 - walkBob;
  const torsoY = body.anchors.torsoY + breathe * 0.7 - walkBob;
  const headY = body.anchors.headY + breathe - walkBob;
  const headR = 25 * headScale;

  // --- LAYER 2: REAR HAIR ---
  if (hair && hair.hasRearLayer) {
    ctx.save();
    ctx.fillStyle = appearance.hairColor;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.4;
    ctx.lineJoin = 'round';

    if (hair.style === 'long_wavy') {
      ctx.beginPath();
      ctx.moveTo(-headR * 1.08, headY - 4);
      ctx.quadraticCurveTo(-headR * 1.38, headY + 28, -headR * 0.96, torsoY + 34);
      ctx.quadraticCurveTo(0, torsoY + 42, headR * 0.96, torsoY + 34);
      ctx.quadraticCurveTo(headR * 1.32, headY + 26, headR * 1.05, headY - 4);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else if (hair.style === 'bob') {
      roundedRectPath(ctx, -headR * 1.15, headY - 8, headR * 2.3, headR * 1.55, 16);
      ctx.fill();
      ctx.stroke();
    } else if (hair.style === 'curly_puff') {
      const puffs = [
        [-22, -6, 15],
        [22, -6, 15],
        [-24, 8, 13],
        [24, 8, 13],
        [-14, -22, 16],
        [14, -22, 16],
        [0, -26, 17],
      ];
      for (const [px, py, pr] of puffs) {
        ctx.beginPath();
        ctx.arc(px * headScale, headY + py * headScale, pr * headScale, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
    } else if (hair.style === 'twin_buns') {
      for (const side of [-1, 1]) {
        ctx.beginPath();
        ctx.arc(side * (headR * 0.92), headY - headR * 0.65, 12.5 * headScale, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
    } else if (hair.style === 'braid_side') {
      for (let i = 0; i < 4; i += 1) {
        ctx.beginPath();
        ctx.ellipse(-headR * 0.85 - i * 1.5, headY + 12 + i * 12, 8, 9, 0.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
    }
    ctx.restore();
  }

  // --- LAYER 3: BACK ARM ---
  ctx.save();
  const backArmAngle = isWaving ? -0.35 : armSwing * 0.03;
  ctx.translate(-15 * wScale, torsoY + 10);
  ctx.rotate(backArmAngle);
  ctx.fillStyle = appearance.topColor;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.2;
  roundedRectPath(ctx, -6, 0, 11, 22 * hScale, 5);
  ctx.fill();
  ctx.stroke();
  // Hand
  ctx.fillStyle = appearance.skinTone;
  ctx.beginPath();
  ctx.arc(-0.5, 24 * hScale, 5.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  // --- LAYER 5 & 7: LEGS & SHOES ---
  const drawLeg = (side: -1 | 1, swing: number) => {
    ctx.save();
    const legTopX = side * 8.5 * wScale;
    const legLen = isSitting ? 22 * hScale : 34 * hScale;
    ctx.translate(legTopX, hipY + 4);
    if (isSitting) {
      ctx.rotate(-0.68);
    } else {
      ctx.rotate(swing * 0.032);
    }

    // Leg / pants fill
    const isShorts = botDef?.visualKind === 'shorts' || botDef?.visualKind === 'skirt';
    ctx.fillStyle = isShorts ? appearance.skinTone : appearance.bottomColor;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.2;
    roundedRectPath(ctx, -5.5, 0, 11, legLen, 5);
    ctx.fill();
    ctx.stroke();

    // Shoe
    ctx.fillStyle = appearance.shoesColor;
    roundedRectPath(ctx, -6.5, legLen - 5, 16, 9, 4.5);
    ctx.fill();
    ctx.stroke();
    if (shoeDef?.visualKind === 'sneakers') {
      ctx.fillStyle = '#FAF2E4';
      ctx.fillRect(-5, legLen + 1.5, 13, 2.2);
    }
    ctx.restore();
  };

  drawLeg(-1, -legSwing);
  drawLeg(1, legSwing);

  // --- LAYER 8A: BOTTOMS (SKIRT / WAISTBAND / SHORTS) ---
  ctx.save();
  ctx.fillStyle = appearance.bottomColor;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.3;
  if (botDef?.visualKind === 'skirt') {
    ctx.beginPath();
    ctx.moveTo(-15 * wScale, hipY - 2);
    ctx.lineTo(15 * wScale, hipY - 2);
    ctx.lineTo(22 * wScale, hipY + 24 * hScale);
    ctx.quadraticCurveTo(0, hipY + 28 * hScale, -22 * wScale, hipY + 24 * hScale);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Pleat lines
    ctx.strokeStyle = 'rgba(59, 43, 35, 0.28)';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(-6, hipY + 3);
    ctx.lineTo(-9, hipY + 23 * hScale);
    ctx.moveTo(6, hipY + 3);
    ctx.lineTo(9, hipY + 23 * hScale);
    ctx.stroke();
  } else {
    roundedRectPath(ctx, -15 * wScale, hipY - 2, 30 * wScale, 14, 5);
    ctx.fill();
    ctx.stroke();
  }
  ctx.restore();

  // --- LAYER 4 & 8B: TORSO & TOP CLOTHING ---
  ctx.save();
  const torsoH = (hipY - torsoY) + 8;
  const torsoW = 32 * wScale;
  ctx.fillStyle = appearance.topColor;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.4;
  roundedRectPath(ctx, -torsoW * 0.5, torsoY, torsoW, torsoH, 11);
  ctx.fill();
  ctx.stroke();

  // Clothing details by visualKind
  if (topDef?.visualKind === 'striped_tee') {
    ctx.fillStyle = '#FAF2E4';
    for (let sy = torsoY + 8; sy < torsoY + torsoH - 5; sy += 8) {
      ctx.fillRect(-torsoW * 0.44, sy, torsoW * 0.88, 3);
    }
  } else if (topDef?.visualKind === 'sweater') {
    // Cozy cardigan button placket
    ctx.strokeStyle = 'rgba(59, 43, 35, 0.35)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(0, torsoY + 4);
    ctx.lineTo(0, torsoY + torsoH - 3);
    ctx.stroke();
    ctx.fillStyle = '#FAF2E4';
    for (let by = torsoY + 11; by < torsoY + torsoH - 6; by += 8) {
      ctx.beginPath();
      ctx.arc(3.5, by, 1.8, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (topDef?.visualKind === 'apron') {
    ctx.fillStyle = '#FAF2E4';
    roundedRectPath(ctx, -10 * wScale, torsoY + 6, 20 * wScale, torsoH - 6, 4);
    ctx.fill();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.6;
    ctx.stroke();
  } else if (topDef?.visualKind === 'vest') {
    ctx.fillStyle = '#FAF2E4';
    ctx.beginPath();
    ctx.moveTo(-6, torsoY);
    ctx.lineTo(0, torsoY + 12);
    ctx.lineTo(6, torsoY);
    ctx.closePath();
    ctx.fill();
  }

  // Collar / Neck (connects seamlessly from torso up into head chin)
  ctx.fillStyle = appearance.skinTone;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2;
  const neckTop = Math.min(torsoY - 12, headY + headR * 0.55);
  const neckH = Math.max(12, torsoY + 4 - neckTop);
  roundedRectPath(ctx, -5.5, neckTop, 11, neckH, 4.5);
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  // --- LAYER 9: HEAD & EXPRESSIVE FACE ---
  ctx.save();
  ctx.translate(0, headY);
  ctx.fillStyle = appearance.skinTone;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.4;

  // Ears
  ctx.beginPath();
  ctx.arc(-headR + 1, 2, 5.5, 0, Math.PI * 2);
  ctx.arc(headR - 1, 2, 5.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Head shape
  ctx.beginPath();
  if (appearance.headShape === 'head_soft_square') {
    roundedRectPath(ctx, -headR, -headR * 0.96, headR * 2, headR * 1.92, 16);
  } else if (appearance.headShape === 'head_round') {
    ctx.arc(0, 0, headR, 0, Math.PI * 2);
  } else {
    ctx.ellipse(0, 0, headR * 0.96, headR * 1.04, 0, 0, Math.PI * 2);
  }
  ctx.fill();
  ctx.stroke();

  // Rosy storybook blush
  if (appearance.blushIntensity > 0.05) {
    ctx.fillStyle = `rgba(216, 118, 102, ${0.42 * appearance.blushIntensity})`;
    ctx.beginPath();
    ctx.ellipse(-11, 7, 5.2, 3, 0, 0, Math.PI * 2);
    ctx.ellipse(13, 7, 5.2, 3, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // Blink calculation (natural gentle blink every ~4.2s)
  const blinkCycle = (timeSec + char.x * 0.013) % 4.4;
  const isBlinking = isSleeping || runtime.expression === 'sleepy' || blinkCycle > 4.24;

  // Eyes (shifted slightly toward facing side for 3/4 storybook charm)
  const eyeY = 1;
  const leftEyeX = -7;
  const rightEyeX = 10;

  ctx.strokeStyle = INK;
  ctx.fillStyle = appearance.eyeColor;
  ctx.lineWidth = 2.1;
  ctx.lineCap = 'round';

  for (const ex of [leftEyeX, rightEyeX]) {
    if (isBlinking || appearance.eyeShape === 'happy_arc') {
      ctx.beginPath();
      if (isSleeping) {
        ctx.arc(ex, eyeY + 1, 3.6, 0.1 * Math.PI, 0.9 * Math.PI);
      } else {
        ctx.arc(ex, eyeY + 2, 3.8, 1.15 * Math.PI, 1.85 * Math.PI);
      }
      ctx.stroke();
    } else {
      const rx = appearance.eyeShape === 'wide' ? 3.8 : 3.2;
      const ry = appearance.eyeShape === 'almond' ? 2.8 : 3.7;
      ctx.beginPath();
      ctx.ellipse(ex, eyeY, rx, ry, 0, 0, Math.PI * 2);
      ctx.fill();
      // Tiny sunlit catchlight
      ctx.fillStyle = '#FFFDF9';
      ctx.beginPath();
      ctx.arc(ex - 1, eyeY - 1.2, 1.15, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = appearance.eyeColor;
    }

    // Eyebrows
    ctx.strokeStyle = appearance.hairColor;
    ctx.lineWidth = appearance.browStyle === 'thick' ? 2.6 : 1.7;
    ctx.beginPath();
    ctx.moveTo(ex - 3.6, eyeY - 6.5);
    ctx.quadraticCurveTo(
      ex,
      eyeY - (appearance.browStyle === 'arched' ? 9 : 7.5),
      ex + 3.6,
      eyeY - 6.5,
    );
    ctx.stroke();
  }

  // Tiny button nose
  ctx.strokeStyle = 'rgba(59, 43, 35, 0.48)';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.arc(2.5, 5, 1.5, 0.2, Math.PI * 0.9);
  ctx.stroke();

  // Mouth
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2;
  ctx.beginPath();
  if (isSleeping) {
    ctx.ellipse(2, 11.5, 2.4, 2, 0, 0, Math.PI * 2);
    ctx.stroke();
  } else if (runtime.expression === 'excited' || appearance.mouthStyle === 'open_joy') {
    ctx.fillStyle = '#B85B4C';
    ctx.arc(2, 9.5, 4.4, 0, Math.PI);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  } else if (appearance.mouthStyle === 'cat_smile') {
    ctx.moveTo(-2.5, 10.5);
    ctx.quadraticCurveTo(0, 13.5, 2, 10.5);
    ctx.quadraticCurveTo(4, 13.5, 6.5, 10.5);
    ctx.stroke();
  } else if (appearance.mouthStyle === 'calm') {
    ctx.moveTo(-2, 11);
    ctx.quadraticCurveTo(2, 12.2, 6, 11);
    ctx.stroke();
  } else {
    ctx.arc(2, 8.8, 4.8, 0.18 * Math.PI, 0.82 * Math.PI);
    ctx.stroke();
  }

  // --- LAYER 10: FRONT HAIR ---
  if (hair) {
    ctx.fillStyle = appearance.hairColor;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.3;
    ctx.beginPath();
    if (hair.style === 'short_crop') {
      ctx.moveTo(-headR * 1.02, -4);
      ctx.quadraticCurveTo(-headR * 0.9, -headR * 1.28, 0, -headR * 1.24);
      ctx.quadraticCurveTo(headR * 1.05, -headR * 1.2, headR * 1.02, -3);
      ctx.quadraticCurveTo(headR * 0.45, -headR * 0.45, 2, -headR * 0.62);
      ctx.quadraticCurveTo(-headR * 0.48, -headR * 0.42, -headR * 1.02, -4);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else if (hair.style === 'curly_puff') {
      ctx.arc(-11, -headR * 0.72, 10, 0, Math.PI * 2);
      ctx.arc(2, -headR * 0.82, 11, 0, Math.PI * 2);
      ctx.arc(14, -headR * 0.7, 9.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    } else {
      // Swept cozy storybook bangs
      ctx.moveTo(-headR * 1.04, 0);
      ctx.quadraticCurveTo(-headR * 1.05, -headR * 1.25, 0, -headR * 1.2);
      ctx.quadraticCurveTo(headR * 1.06, -headR * 1.22, headR * 1.04, 0);
      ctx.quadraticCurveTo(headR * 0.52, -headR * 0.56, -2, -headR * 0.44);
      ctx.quadraticCurveTo(-headR * 0.62, -headR * 0.3, -headR * 1.04, 0);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }
  }

  // --- LAYER 11: FRONT ACCESSORIES (HEAD / EYEWEAR) ---
  if (accDef?.visualKind === 'glasses') {
    ctx.strokeStyle = appearance.accessoryColor;
    ctx.lineWidth = 2.1;
    ctx.beginPath();
    ctx.arc(leftEyeX, eyeY, 6.2, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(rightEyeX, eyeY, 6.2, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(leftEyeX + 6.2, eyeY);
    ctx.lineTo(rightEyeX - 6.2, eyeY);
    ctx.stroke();
  } else if (accDef?.visualKind === 'beret') {
    ctx.fillStyle = appearance.accessoryColor;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.ellipse(-3, -headR * 0.96, headR * 1.08, 10.5, -0.18, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-4, -headR * 1.32);
    ctx.lineTo(-2, -headR * 1.48);
    ctx.stroke();
  } else if (accDef?.visualKind === 'bow') {
    ctx.fillStyle = appearance.accessoryColor;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.ellipse(12, -headR * 0.92, 8, 5, -0.3, 0, Math.PI * 2);
    ctx.ellipse(22, -headR * 0.8, 8, 5, 0.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(17, -headR * 0.86, 3.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }
  ctx.restore(); // end head

  // Neck scarf accessory
  if (accDef?.visualKind === 'scarf') {
    ctx.save();
    ctx.fillStyle = appearance.accessoryColor;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2;
    roundedRectPath(ctx, -14 * wScale, torsoY - 3, 28 * wScale, 9, 4.5);
    ctx.fill();
    ctx.stroke();
    roundedRectPath(ctx, 4, torsoY + 3, 8, 17, 3);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  // --- LAYER 6 & 12: FRONT ARM & HELD OBJECTS ---
  ctx.save();
  const frontShoulderX = 14 * wScale;
  const frontShoulderY = torsoY + 10;
  let frontArmAngle = -armSwing * 0.03;
  if (isWaving) {
    frontArmAngle = -2.35 + Math.sin(timeSec * 10) * 0.25;
  } else if (isDrinking || isReading || isWatering || runtime.heldItemKind !== 'none') {
    frontArmAngle = -0.88 + Math.sin(timeSec * 3.5) * 0.08;
  }

  ctx.translate(frontShoulderX, frontShoulderY);
  ctx.rotate(frontArmAngle);
  ctx.fillStyle = appearance.topColor;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.2;
  roundedRectPath(ctx, -5, 0, 11, 22 * hScale, 5);
  ctx.fill();
  ctx.stroke();

  // Hand
  ctx.fillStyle = appearance.skinTone;
  ctx.beginPath();
  ctx.arc(0.5, 24 * hScale, 5.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Held item anchored to hand!
  if (runtime.heldItemKind === 'teacup' || isDrinking) {
    ctx.save();
    ctx.translate(2, 24 * hScale);
    ctx.rotate(-frontArmAngle);
    ctx.fillStyle = '#C86D51';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.9;
    roundedRectPath(ctx, -6, -7, 13, 12, 3);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(7, -1, 3.2, -Math.PI * 0.5, Math.PI * 0.5);
    ctx.stroke();
    ctx.restore();
  } else if (runtime.heldItemKind === 'storybook' || isReading) {
    ctx.save();
    ctx.translate(5, 22 * hScale);
    ctx.rotate(-frontArmAngle - 0.12);
    ctx.fillStyle = '#557699';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.9;
    roundedRectPath(ctx, -11, -8, 22, 15, 2.5);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#FAF6EE';
    ctx.fillRect(-8.5, -5.5, 7.5, 10);
    ctx.fillRect(1, -5.5, 7.5, 10);
    ctx.restore();
  } else if (runtime.heldItemKind === 'cookie') {
    ctx.save();
    ctx.translate(2, 23 * hScale);
    ctx.fillStyle = '#D99B43';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.arc(0, 0, 6.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#5B3A29';
    ctx.beginPath();
    ctx.arc(-2, -1, 1.3, 0, Math.PI * 2);
    ctx.arc(2.5, 1.5, 1.3, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  } else if (isWatering) {
    ctx.save();
    ctx.translate(4, 23 * hScale);
    ctx.rotate(-frontArmAngle + 0.35);
    ctx.fillStyle = '#6C8B67';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.9;
    roundedRectPath(ctx, -7, -6, 14, 12, 3);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(7, -1);
    ctx.lineTo(17, -6);
    ctx.stroke();
    ctx.restore();
  }
  ctx.restore();

  ctx.restore(); // end facing/sleeping transform

  // --- EXPRESSIVE STORYBOOK SPEECH / EMOTE BUBBLE ---
  if (runtime.bubble) {
    const bubbleY = headY - 46;
    const text = runtime.bubble.text;
    ctx.save();
    ctx.font = '600 12px "Plus Jakarta Sans", sans-serif';
    const tw = ctx.measureText(text).width;
    const bw = Math.max(76, tw + 24);
    const bh = 28;
    ctx.fillStyle = '#FFFDF8';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2;
    roundedRectPath(ctx, -bw * 0.5, bubbleY - bh, bw, bh, 12);
    ctx.fill();
    ctx.stroke();
    // Tail
    ctx.beginPath();
    ctx.moveTo(-5, bubbleY);
    ctx.lineTo(0, bubbleY + 7);
    ctx.lineTo(6, bubbleY);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = INK;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, 0, bubbleY - bh * 0.5 + 0.5);
    ctx.restore();
  }

  // --- DEVELOPER WORKBENCH DEBUG OVERLAYS ---
  if (options?.debugFlags) {
    const dbg = options.debugFlags;
    if (dbg.showAnchors) {
      // Feet anchor (origin 0,0)
      ctx.fillStyle = '#E11D48';
      ctx.beginPath();
      ctx.arc(0, 0, 4.5, 0, Math.PI * 2);
      ctx.fill();
      // Head anchor
      ctx.fillStyle = '#2563EB';
      ctx.beginPath();
      ctx.arc(0, body.anchors.headY, 4, 0, Math.PI * 2);
      ctx.fill();
      // Hand attachment anchor
      ctx.fillStyle = '#059669';
      ctx.beginPath();
      ctx.arc(body.anchors.handOffsetX * runtime.facing, body.anchors.handOffsetY, 4, 0, Math.PI * 2);
      ctx.fill();
    }
    if (dbg.showHitboxes) {
      ctx.strokeStyle = 'rgba(37, 99, 235, 0.85)';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(-26, body.anchors.headY - 28, 52, Math.abs(body.anchors.headY) + 30);
    }
    if (dbg.showDepthLines) {
      ctx.strokeStyle = 'rgba(217, 119, 6, 0.85)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(-34, 0);
      ctx.lineTo(34, 0);
      ctx.stroke();
    }
    if (dbg.showIds) {
      ctx.font = '600 10px "JetBrains Mono", monospace';
      ctx.fillStyle = '#231D1A';
      ctx.fillRect(-38, 8, 76, 16);
      ctx.fillStyle = '#FAF6EE';
      ctx.textAlign = 'center';
      ctx.fillText(char.id, 0, 19);
    }
  }

  ctx.restore();
}

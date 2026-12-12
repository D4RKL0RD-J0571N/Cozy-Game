import { useEffect, useRef } from 'react';
import type { CharacterInstance, DebugOverlayFlags } from '../domain/types';
import { drawCharacter } from '../engine/drawCharacter';

// ============================================================================
// REUSABLE LIVE CHARACTER CANVAS PREVIEW
// Used inside Character Creator, Wardrobe, and Developer Character Inspector
// using the exact same layered drawCharacter routine as the main room scene!
// ============================================================================

interface CharacterPreviewCanvasProps {
  character: CharacterInstance;
  width?: number;
  height?: number;
  scale?: number;
  debugFlags?: DebugOverlayFlags;
  className?: string;
}

export function CharacterPreviewCanvas({
  character,
  width = 210,
  height = 250,
  scale = 1.35,
  debugFlags,
  className = '',
}: CharacterPreviewCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const charRef = useRef(character);
  const debugRef = useRef(debugFlags);

  charRef.current = character;
  debugRef.current = debugFlags;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let timeoutId = 0;
    let cancelled = false;
    const startTime = performance.now();

    const draw = (now: number) => {
      if (cancelled) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      if (canvas.width !== Math.round(width * dpr) || canvas.height !== Math.round(height * dpr)) {
        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(height * dpr);
      }

      ctx.save();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      // Soft warm storybook studio pedestal backdrop
      const grad = ctx.createRadialGradient(
        width * 0.5,
        height * 0.48,
        16,
        width * 0.5,
        height * 0.5,
        width * 0.56,
      );
      grad.addColorStop(0, '#FFFDF8');
      grad.addColorStop(1, '#EFE5D2');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      const t = (now - startTime) * 0.001;
      const previewChar: CharacterInstance = {
        ...charRef.current,
        x: width * 0.5,
        y: height * 0.85,
        runtime: {
          ...charRef.current.runtime,
          bubble: null,
          walkDistance: charRef.current.runtime.pose === 'walk' ? t * 110 : 0,
        },
      };

      drawCharacter(ctx, previewChar, t, {
        overrideScale: scale,
        debugFlags: debugRef.current,
      });

      ctx.restore();
      timeoutId = window.setTimeout(() => {
        if (!cancelled) rafId = requestAnimationFrame(draw);
      }, 24);
    };

    rafId = requestAnimationFrame(draw);
    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      window.clearTimeout(timeoutId);
    };
  }, [width, height, scale]);

  return (
    <canvas
      ref={canvasRef}
      style={{ width, height }}
      className={`block rounded-xl border border-[#D9C9B2] ${className}`}
      aria-label={`Live preview of ${character.name}`}
    />
  );
}

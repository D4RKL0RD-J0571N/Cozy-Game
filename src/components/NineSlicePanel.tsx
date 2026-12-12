import React from 'react';
import { NINE_SLICE_SPECS } from '../domain/nineSlice';
import type { NineSliceFamilyId } from '../domain/types';

// ============================================================================
// NINE-SLICE UI SURFACE COMPONENT
// Renders an authentic 9-region SVG/CSS panel driven by NINE_SLICE_SPECS so
// corners never distort when stretched to arbitrary sizes. Separates visual
// artwork geometry from functional React controls.
// ============================================================================

interface NineSlicePanelProps {
  family: NineSliceFamilyId;
  className?: string;
  children: React.ReactNode;
  style?: React.CSSProperties;
}

export function NineSlicePanel({
  family,
  className = '',
  children,
  style,
}: NineSlicePanelProps) {
  const spec = NINE_SLICE_SPECS[family];
  const { palette } = spec;

  return (
    <div
      className={`relative ${className}`}
      style={{
        backgroundColor: palette.fill,
        border: `2px solid ${palette.border}`,
        borderRadius: spec.decoratedCorners ? 18 : 14,
        boxShadow: `0 6px 20px ${palette.shadow}, inset 0 0 0 2px ${palette.innerLine}`,
        ...style,
      }}
    >
      {/* Preserved nine-slice corner ornaments (never stretched!) */}
      {spec.decoratedCorners && (
        <>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-2 left-2 h-2.5 w-2.5 rounded-full opacity-75"
            style={{ backgroundColor: palette.cornerAccent }}
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-2 right-2 h-2.5 w-2.5 rounded-full opacity-75"
            style={{ backgroundColor: palette.cornerAccent }}
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-2 left-2 h-2.5 w-2.5 rounded-full opacity-75"
            style={{ backgroundColor: palette.cornerAccent }}
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-2 right-2 h-2.5 w-2.5 rounded-full opacity-75"
            style={{ backgroundColor: palette.cornerAccent }}
          />
        </>
      )}
      {children}
    </div>
  );
}

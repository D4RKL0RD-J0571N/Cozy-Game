import flowAssetsData from '../data/flowAssets.json';
import { BODY_DEFS, CLOTHING_DEFS, HAIR_DEFS, OBJECT_DEFS } from './definitions';
import { NINE_SLICE_LIST } from './nineSlice';
import type { AssetRecord } from './types';

// ============================================================================
// ASSET REGISTRY & VALIDATION
// Tracks every visual asset ID, planned Flow batch, file path, and usage refs.
// Organized Google Flow PNGs in src/data/flowAssets.json automatically upgrade
// matching procedural records to `flow_imported` and register new assets.
// ============================================================================

const FLOW_IMPORTED_RECORDS = flowAssetsData as readonly AssetRecord[];
const FLOW_IMPORTED_BY_ID = new Map<string, AssetRecord>(
  FLOW_IMPORTED_RECORDS.map((record) => [record.id, record]),
);

function applyFlowOverride(record: AssetRecord): AssetRecord {
  const imported = FLOW_IMPORTED_BY_ID.get(record.id);
  if (!imported) return record;
  return {
    ...record,
    filename: imported.filename,
    path: imported.path,
    originalPath: imported.originalPath,
    category: imported.category,
    width: imported.width,
    height: imported.height,
    transparent: imported.transparent,
    sourceBatch: imported.sourceBatch,
    status: 'flow_imported',
    notes: imported.notes,
  };
}

const BASE_ASSET_REGISTRY: readonly AssetRecord[] = [
  // Batch 02 — Character Body Bases
  ...BODY_DEFS.map<AssetRecord>((b) => ({
    id: b.assetId,
    filename: `${b.id}_front_01.png`,
    path: `/assets/characters/bodies/${b.id}_front_01.png`,
    category: 'character_body',
    width: 512,
    height: 768,
    transparent: true,
    animated: true,
    sourceBatch: 'Batch 02 — Character Body Bases',
    status: 'procedural_ready',
    notes: 'Layered procedural Storybook Gouache renderer active; swap-ready for Flow PNG.',
  })),

  // Batch 04 — Hairstyles
  ...HAIR_DEFS.flatMap<AssetRecord>((h) => {
    const records: AssetRecord[] = [
      {
        id: h.frontAssetId,
        filename: `${h.id}_front_01.png`,
        path: `/assets/characters/hair/${h.id}_front_01.png`,
        category: 'character_hair',
        width: 512,
        height: 512,
        transparent: true,
        animated: false,
        sourceBatch: 'Batch 04 — Hairstyles',
        status: 'procedural_ready',
        notes: 'Front hair layer aligned to master head anchor.',
      },
    ];
    if (h.rearAssetId) {
      records.push({
        id: h.rearAssetId,
        filename: `${h.id}_rear_01.png`,
        path: `/assets/characters/hair/${h.id}_rear_01.png`,
        category: 'character_hair',
        width: 512,
        height: 512,
        transparent: true,
        animated: false,
        sourceBatch: 'Batch 04 — Hairstyles',
        status: 'procedural_ready',
        notes: 'Rear hair layer rendered behind body silhouette.',
      });
    }
    return records;
  }),

  // Batch 05 & 07 — Clothing & Accessories
  ...CLOTHING_DEFS.map<AssetRecord>((c) => ({
    id: c.assetId,
    filename: `clothing_${c.slot}_${c.visualKind}_01.png`,
    path: `/assets/characters/clothing/clothing_${c.slot}_${c.visualKind}_01.png`,
    category: 'clothing',
    width: 512,
    height: 512,
    transparent: true,
    animated: false,
    sourceBatch: c.slot === 'accessory' ? 'Batch 07 — Accessories' : 'Batch 05 — Clothing: Everyday',
    status: 'procedural_ready',
    notes: `Compatible with: ${c.compatibleBodies.join(', ')}.`,
  })),

  // Batch 09, 10, 11, 12, 17, 18 — Furniture & Props
  ...OBJECT_DEFS.map<AssetRecord>((o) => ({
    id: o.assetId,
    filename: `${o.id}_01.png`,
    path: `/assets/objects/${o.category}/${o.id}_01.png`,
    category: o.category === 'handheld' ? 'prop' : 'furniture',
    width: Math.max(256, Math.round(o.width * 2)),
    height: Math.max(256, Math.round(o.height * 2)),
    transparent: true,
    animated: o.capabilities.includes('open_close') || o.capabilities.includes('toggle_light'),
    sourceBatch:
      o.category === 'kitchen'
        ? 'Batch 12 — Furniture: Kitchens'
        : o.category === 'bedroom'
          ? 'Batch 11 — Furniture: Bedrooms'
          : o.category === 'plants'
            ? 'Batch 17 — Plants & Decorations'
            : o.category === 'handheld'
              ? 'Batch 09 — Character Held Objects'
              : 'Batch 10 — Furniture: Living Spaces',
    status: 'procedural_ready',
    notes: `${o.placementLayer} placement · ${o.variants.length} color variants.`,
  })),

  // Batch 21 — Nine-Slice UI Library
  ...NINE_SLICE_LIST.map<AssetRecord>((ns) => ({
    id: ns.assetId,
    filename: `ui_nineslice_${ns.id}_01.png`,
    path: `/assets/ui/nineslice/ui_nineslice_${ns.id}_01.png`,
    category: 'ui_nineslice',
    width: ns.sourceWidth,
    height: ns.sourceHeight,
    transparent: true,
    animated: false,
    sourceBatch: 'Batch 21 — Nine-Slice UI Library',
    status: 'procedural_ready',
    notes: `Borders T${ns.borderTop} R${ns.borderRight} B${ns.borderBottom} L${ns.borderLeft} (${ns.edgeMode}).`,
  })),

  // Planned expansion asset records
  {
    id: 'asset_pet_cat_tabby',
    filename: 'pet_cat_tabby_idle_01.png',
    path: '/assets/pets/pet_cat_tabby_idle_01.png',
    category: 'pet',
    width: 512,
    height: 512,
    transparent: true,
    animated: true,
    sourceBatch: 'Batch 16 — Pets and Animals',
    status: 'flow_planned',
    notes: 'Planned for Phase 4 expansion pack (not yet bound to runtime entity).',
  },
  {
    id: 'asset_fx_confetti_burst',
    filename: 'fx_confetti_burst_01.png',
    path: '/assets/fx/fx_confetti_burst_01.png',
    category: 'fx',
    width: 256,
    height: 256,
    transparent: true,
    animated: true,
    sourceBatch: 'Batch 24 — Special Effects and Feedback',
    status: 'flow_planned',
    notes: 'Planned celebratory particle texture sheet.',
  },
];

const BASE_IDS = new Set(BASE_ASSET_REGISTRY.map((r) => r.id));

export const ASSET_REGISTRY: readonly AssetRecord[] = [
  ...BASE_ASSET_REGISTRY.map(applyFlowOverride),
  ...FLOW_IMPORTED_RECORDS.filter((r) => !BASE_IDS.has(r.id)),
];

export interface AssetAuditReport {
  totalRegistered: number;
  flowImportedCount: number;
  proceduralReadyCount: number;
  flowPlannedCount: number;
  missingAssetIds: string[];
  unusedAssetIds: string[];
  usageByAssetId: Record<string, string[]>;
}

export function auditAssetRegistry(
  registry: readonly AssetRecord[] = ASSET_REGISTRY,
): AssetAuditReport {
  const registeredIds = new Set(registry.map((r) => r.id));
  const usageByAssetId: Record<string, string[]> = {};
  const missingSet = new Set<string>();

  const recordUsage = (assetId: string, defId: string) => {
    if (!usageByAssetId[assetId]) {
      usageByAssetId[assetId] = [];
    }
    usageByAssetId[assetId].push(defId);
    if (!registeredIds.has(assetId)) {
      missingSet.add(assetId);
    }
  };

  for (const b of BODY_DEFS) recordUsage(b.assetId, b.id);
  for (const h of HAIR_DEFS) {
    recordUsage(h.frontAssetId, h.id);
    if (h.rearAssetId) recordUsage(h.rearAssetId, h.id);
  }
  for (const c of CLOTHING_DEFS) recordUsage(c.assetId, c.id);
  for (const o of OBJECT_DEFS) recordUsage(o.assetId, o.id);
  for (const ns of NINE_SLICE_LIST) recordUsage(ns.assetId, ns.id);

  const unusedAssetIds = registry
    .filter((a) => !usageByAssetId[a.id] || usageByAssetId[a.id].length === 0)
    .map((a) => a.id);

  return {
    totalRegistered: registry.length,
    flowImportedCount: registry.filter((a) => a.status === 'flow_imported').length,
    proceduralReadyCount: registry.filter((a) => a.status === 'procedural_ready').length,
    flowPlannedCount: registry.filter((a) => a.status === 'flow_planned').length,
    missingAssetIds: Array.from(missingSet),
    unusedAssetIds,
    usageByAssetId,
  };
}

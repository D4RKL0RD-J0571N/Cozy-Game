import {
  Activity,
  Box,
  Crosshair,
  Download,
  FileJson,
  Layers,
  PackageCheck,
  Pause,
  Play,
  RotateCcw,
  StepForward,
  UserCheck,
  X,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { ASSET_REGISTRY, auditAssetRegistry } from '../domain/assetRegistry';
import {
  ANIMATION_DEFS,
  CLOTHING_DEFS,
  HAIR_DEFS,
  INTERACTION_DEFS,
  OBJECT_DEFS,
  OBJECT_DEF_MAP,
} from '../domain/definitions';
import { NINE_SLICE_LIST } from '../domain/nineSlice';
import type {
  AnchorOverride,
  CharacterPose,
  ContentPackage,
  DebugOverlayFlags,
  DomainEvent,
  NineSliceFamilyId,
  WorldSaveData,
} from '../domain/types';
import {
  getEffectiveObjectMetrics,
  validateCharacterAppearance,
  validateContentPackage,
} from '../domain/validation';
import { CharacterPreviewCanvas } from './CharacterPreviewCanvas';
import { NineSlicePanel } from './NineSlicePanel';

interface DeveloperWorkbenchProps {
  world: WorldSaveData;
  simPaused: boolean;
  debugFlags: DebugOverlayFlags;
  eventLog: DomainEvent[];
  onToggleSimPaused: () => void;
  onStepSimulation: () => void;
  onUpdateDebugFlags: (patch: Partial<DebugOverlayFlags>) => void;
  onUpdateAnchorOverride: (defId: string, override: AnchorOverride | null) => void;
  onTeleportCharacter: (charId: string, x: number, y: number) => void;
  onSetCharacterPose: (charId: string, pose: CharacterPose) => void;
  onResetCharacterStates: () => void;
  onClose: () => void;
}

type WorkbenchTab =
  | 'runtime'
  | 'anchors'
  | 'character'
  | 'definitions'
  | 'assets'
  | 'packages';

export function DeveloperWorkbench({
  world,
  simPaused,
  debugFlags,
  eventLog,
  onToggleSimPaused,
  onStepSimulation,
  onUpdateDebugFlags,
  onUpdateAnchorOverride,
  onTeleportCharacter,
  onSetCharacterPose,
  onResetCharacterStates,
  onClose,
}: DeveloperWorkbenchProps) {
  const [tab, setTab] = useState<WorkbenchTab>('runtime');
  const [selectedDefId, setSelectedDefId] = useState<string>(OBJECT_DEFS[0].id);
  const [selectedCharId, setSelectedCharId] = useState<string>(
    world.activeCharacterId || world.characters[0]?.id || '',
  );
  const [assetQuery, setAssetQuery] = useState('');
  const [nsFamily, setNsFamily] = useState<NineSliceFamilyId>('warm_illustrated');
  const [nsWidth, setNsWidth] = useState(260);
  const [nsHeight, setNsHeight] = useState(110);
  const [pkgInput, setPkgInput] = useState('');
  const [pkgReport, setPkgReport] = useState<{
    valid: boolean;
    errors: string[];
    warnings: string[];
  } | null>(null);

  const assetAudit = useMemo(() => auditAssetRegistry(ASSET_REGISTRY), []);

  const filteredAssets = useMemo(() => {
    const q = assetQuery.trim().toLowerCase();
    return ASSET_REGISTRY.filter(
      (a) =>
        !q ||
        a.id.toLowerCase().includes(q) ||
        a.filename.toLowerCase().includes(q) ||
        a.sourceBatch.toLowerCase().includes(q),
    );
  }, [assetQuery]);

  const activeDef = OBJECT_DEF_MAP[selectedDefId] ?? OBJECT_DEFS[0];
  const effectiveMetrics = getEffectiveObjectMetrics(activeDef, world.anchorOverrides);
  const inspectedChar =
    world.characters.find((c) => c.id === selectedCharId) ?? world.characters[0];

  const handleExportPackage = () => {
    const pkg: ContentPackage = {
      packageId: 'meadowloom_core_vertical_slice',
      name: 'Meadowloom Core Content Package',
      version: '0.1.0',
      schemaVersion: 1,
      exportedAt: new Date().toISOString(),
      objects: [...OBJECT_DEFS],
      clothing: [...CLOTHING_DEFS],
      hair: [...HAIR_DEFS],
      assets: [...ASSET_REGISTRY],
    };
    const blob = new Blob([JSON.stringify(pkg, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'meadowloom_content_package_v0.1.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleValidatePackage = () => {
    try {
      const parsed = JSON.parse(pkgInput);
      setPkgReport(validateContentPackage(parsed));
    } catch {
      setPkgReport({ valid: false, errors: ['Invalid JSON syntax.'], warnings: [] });
    }
  };

  return (
    <aside
      aria-label="Developer Content Workbench"
      className="pointer-events-auto fixed top-14 right-3 bottom-3 z-30 flex w-[540px] max-w-[calc(100vw-24px)] flex-col text-[#F5EDE2]"
    >
      <NineSlicePanel
        family="neutral_utility"
        className="flex h-full flex-col overflow-hidden"
      >
        {/* Studio Header */}
        <div className="flex items-center justify-between border-b border-[#3D312B] px-4 py-3">
          <div>
            <h2 className="font-display text-lg font-bold text-[#FAF6EE]">
              Developer Content Workbench
            </h2>
            <p className="text-xs text-[#B8A699]">
              Inspect runtime state, anchors, definitions, asset references & nine-slice UI
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Developer Workbench"
            className="rounded-lg border border-[#4C3E36] bg-[#2F2622] p-1.5 text-[#FAF6EE] hover:bg-[#3F332D]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Debug Overlay Strip (always quick to toggle!) */}
        <div className="flex flex-wrap items-center gap-1.5 border-b border-[#3D312B] bg-[#1C1714] px-4 py-2">
          <span className="mr-1 text-[11px] font-semibold text-[#A89688]">Overlays:</span>
          {(
            [
              ['showAnchors', 'Anchors'],
              ['showHitboxes', 'Hitboxes'],
              ['showInteractionPoints', 'Interact Pts'],
              ['showDepthLines', 'Depth Y'],
              ['showWalkBounds', 'Walk Zone'],
              ['showIds', 'IDs'],
            ] as Array<[keyof DebugOverlayFlags, string]>
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => onUpdateDebugFlags({ [key]: !debugFlags[key] })}
              className={`rounded-md border px-2 py-0.5 text-[11px] font-medium transition-colors whitespace-nowrap ${
                debugFlags[key]
                  ? 'border-[#D99B43] bg-[#D99B43]/20 text-[#F6D28B]'
                  : 'border-[#3E322C] bg-[#29221E] text-[#B5A598] hover:text-[#FAF6EE]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Workbench Navigation Tabs */}
        <div className="flex gap-1 overflow-x-auto border-b border-[#3D312B] bg-[#2A221E] px-3 py-2">
          {(
            [
              ['runtime', 'Runtime', Activity],
              ['anchors', 'Anchors', Crosshair],
              ['character', 'Characters', UserCheck],
              ['definitions', 'Schemas', FileJson],
              ['assets', 'Assets & 9-Slice', Layers],
              ['packages', 'Packages', PackageCheck],
            ] as const
          ).map(([id, label, Icon]) => (
            <button
              key={id}
              type="button"
              onClick={() => setTab(id)}
              className={`flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                tab === id
                  ? 'bg-[#D99B43] text-[#231D1A]'
                  : 'text-[#C8B8AB] hover:bg-[#382E28] hover:text-[#FAF6EE]'
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              {label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="meadow-scroll flex-1 space-y-4 overflow-y-auto p-4 text-xs">
          {tab === 'runtime' && (
            <>
              {/* Simulation Controls */}
              <div className="flex flex-wrap items-center gap-2 rounded-xl border border-[#3E322C] bg-[#2A221E] p-3">
                <button
                  type="button"
                  onClick={onToggleSimPaused}
                  className="flex items-center gap-1.5 rounded-lg bg-[#D99B43] px-3 py-1.5 font-semibold text-[#231D1A] hover:bg-[#E4AC5A] whitespace-nowrap"
                >
                  {simPaused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
                  {simPaused ? 'Resume Sim' : 'Pause Sim'}
                </button>
                <button
                  type="button"
                  onClick={onStepSimulation}
                  className="flex items-center gap-1.5 rounded-lg border border-[#4C3E36] bg-[#332924] px-3 py-1.5 font-semibold text-[#FAF6EE] hover:bg-[#41352F] whitespace-nowrap"
                >
                  <StepForward className="h-3.5 w-3.5" />
                  Step +0.25s
                </button>
                <button
                  type="button"
                  onClick={onResetCharacterStates}
                  className="flex items-center gap-1.5 rounded-lg border border-[#4C3E36] bg-[#332924] px-3 py-1.5 font-semibold text-[#FAF6EE] hover:bg-[#41352F] whitespace-nowrap"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Reset Poses
                </button>
              </div>

              {/* Character Runtime Diagnostics */}
              <div className="space-y-2">
                <h3 className="font-semibold text-[#D9C7B8]">Live Character States</h3>
                {world.characters.map((c) => (
                  <div
                    key={c.id}
                    className="rounded-xl border border-[#3E322C] bg-[#2B231F] p-3"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-[#FAF6EE]">
                        {c.name}{' '}
                        <span className="font-mono-tabular text-[#A89688]">({c.id})</span>
                      </span>
                      <button
                        type="button"
                        onClick={() => onTeleportCharacter(c.id, 600, 520)}
                        className="rounded-md border border-[#4C3E36] px-2 py-0.5 text-[11px] text-[#E6D4C2] hover:bg-[#3A2F2A]"
                      >
                        Center
                      </button>
                    </div>
                    <div className="mt-1.5 grid grid-cols-2 gap-1 font-mono-tabular text-[11px] text-[#C6B6A8]">
                      <span>Pos: ({Math.round(c.x)}, {Math.round(c.y)})</span>
                      <span>Pose: {c.runtime.pose}</span>
                      <span>Room: {c.roomId}</span>
                      <span>Target: {c.runtime.activeObjectId ?? 'none'}</span>
                    </div>
                    <p className="mt-1 text-[11px] text-[#D99B43]">
                      Routine: {c.routine.enabled ? 'AUTO' : 'MANUAL'} — {c.runtime.lastRoutineStatus}
                    </p>
                  </div>
                ))}
              </div>

              {/* Live Event Log */}
              <div>
                <h3 className="mb-1.5 font-semibold text-[#D9C7B8]">
                  Domain Event Log ({eventLog.length})
                </h3>
                <div className="max-h-48 space-y-1 overflow-y-auto rounded-xl border border-[#3E322C] bg-[#1A1512] p-2.5 font-mono text-[11px]">
                  {eventLog.length === 0 ? (
                    <p className="text-[#8E7D70]">No events logged yet.</p>
                  ) : (
                    eventLog.slice(0, 20).map((evt) => (
                      <div key={evt.id} className="text-[#DDD0C4]">
                        <span className="text-[#D99B43]">[{evt.category}]</span> {evt.message}
                      </div>
                    ))
                  )}
                </div>
              </div>
            </>
          )}

          {tab === 'anchors' && (
            <>
              <div className="flex items-center justify-between gap-2">
                <label className="flex-1">
                  <span className="mb-1 block text-[#C8B8AB]">Inspect Object Definition</span>
                  <select
                    value={selectedDefId}
                    onChange={(e) => setSelectedDefId(e.target.value)}
                    className="w-full rounded-lg border border-[#4C3E36] bg-[#2D2420] px-2.5 py-1.5 text-xs text-[#FAF6EE]"
                  >
                    {OBJECT_DEFS.map((o) => (
                      <option key={o.id} value={o.id}>
                        {o.name} ({o.id})
                      </option>
                    ))}
                  </select>
                </label>
                <button
                  type="button"
                  onClick={() => onUpdateAnchorOverride(activeDef.id, null)}
                  className="mt-4 rounded-lg border border-[#4C3E36] bg-[#332924] px-2.5 py-1.5 text-xs text-[#FAF6EE] hover:bg-[#41352F]"
                >
                  Reset
                </button>
              </div>

              <div className="space-y-3 rounded-xl border border-[#3E322C] bg-[#2B231F] p-3.5">
                <p className="text-[11px] text-[#B8A699]">
                  Enable &quot;Hitboxes&quot; and &quot;Interact Pts&quot; overlays above to preview live anchor updates in the room.
                </p>

                {(
                  [
                    ['interactionOffsetX', 'Interaction Point Offset X', -120, 120],
                    ['interactionOffsetY', 'Interaction Point Offset Y', -40, 200],
                    ['hitboxWidth', 'Hitbox Width (px)', 32, 300],
                    ['hitboxHeight', 'Hitbox Height (px)', 32, 240],
                  ] as const
                ).map(([field, label, min, max]) => (
                  <label key={field} className="block">
                    <div className="mb-1 flex justify-between text-[#E5D7C8]">
                      <span>{label}</span>
                      <span className="font-mono-tabular text-[#D99B43]">
                        {effectiveMetrics[field]}px
                      </span>
                    </div>
                    <input
                      type="range"
                      min={min}
                      max={max}
                      value={effectiveMetrics[field]}
                      onChange={(e) =>
                        onUpdateAnchorOverride(activeDef.id, {
                          ...effectiveMetrics,
                          [field]: Number(e.target.value),
                        })
                      }
                      className="w-full accent-[#D99B43]"
                    />
                  </label>
                ))}
              </div>

              <div className="rounded-xl border border-[#3E322C] bg-[#1C1714] p-3 font-mono-tabular text-[11px] text-[#C8B8AB]">
                <p>Placement Layer: {activeDef.placementLayer}</p>
                <p>Capabilities: {activeDef.capabilities.join(', ')}</p>
                <p>Asset Ref: {activeDef.assetId}</p>
              </div>
            </>
          )}

          {tab === 'character' && inspectedChar && (
            <>
              <div className="flex items-center gap-3">
                <CharacterPreviewCanvas
                  character={inspectedChar}
                  width={156}
                  height={186}
                  scale={1.08}
                  debugFlags={{
                    showAnchors: true,
                    showHitboxes: true,
                    showInteractionPoints: false,
                    showDepthLines: true,
                    showWalkBounds: false,
                    showIds: false,
                  }}
                />
                <div className="flex-1 space-y-2">
                  <select
                    aria-label="Select character to inspect"
                    value={inspectedChar.id}
                    onChange={(e) => setSelectedCharId(e.target.value)}
                    className="w-full rounded-lg border border-[#4C3E36] bg-[#2D2420] px-2.5 py-1.5 text-xs text-[#FAF6EE]"
                  >
                    {world.characters.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name} ({c.id})
                      </option>
                    ))}
                  </select>

                  <p className="text-[11px] text-[#B8A699]">
                    Compatibility Check:{' '}
                    <span className="font-semibold text-[#84C77D]">
                      {validateCharacterAppearance(inspectedChar.appearance).valid
                        ? 'VALID (All 12 layers aligned)'
                        : 'ERRORS DETECTED'}
                    </span>
                  </p>

                  <div>
                    <p className="mb-1 text-[11px] text-[#C8B8AB]">Test Animation Pose:</p>
                    <div className="flex flex-wrap gap-1">
                      {ANIMATION_DEFS.map((anim) => (
                        <button
                          key={anim.id}
                          type="button"
                          onClick={() => onSetCharacterPose(inspectedChar.id, anim.id)}
                          className={`rounded-md border px-2 py-1 text-[11px] font-medium ${
                            inspectedChar.runtime.pose === anim.id
                              ? 'border-[#D99B43] bg-[#D99B43] text-[#231D1A]'
                              : 'border-[#4C3E36] bg-[#2E2521] text-[#E6D8CA]'
                          }`}
                        >
                          {anim.id}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-[#3E322C] bg-[#1C1714] p-3 font-mono text-[11px] text-[#C8B8AB]">
                <p>Body: {inspectedChar.appearance.bodyId}</p>
                <p>Hair: {inspectedChar.appearance.hairId}</p>
                <p>Top: {inspectedChar.appearance.topId} ({inspectedChar.appearance.topColor})</p>
                <p>Bottom: {inspectedChar.appearance.bottomId}</p>
                <p>Accessory: {inspectedChar.appearance.accessoryId ?? 'none'}</p>
              </div>
            </>
          )}

          {tab === 'definitions' && (
            <>
              <div className="grid grid-cols-3 gap-2 font-mono-tabular">
                <div className="rounded-lg border border-[#3E322C] bg-[#2B231F] p-2.5">
                  <div className="text-lg font-bold text-[#FAF6EE]">{OBJECT_DEFS.length}</div>
                  <div className="text-[11px] text-[#B8A699]">Object Defs</div>
                </div>
                <div className="rounded-lg border border-[#3E322C] bg-[#2B231F] p-2.5">
                  <div className="text-lg font-bold text-[#FAF6EE]">
                    {Object.keys(INTERACTION_DEFS).length}
                  </div>
                  <div className="text-[11px] text-[#B8A699]">Capabilities</div>
                </div>
                <div className="rounded-lg border border-[#3E322C] bg-[#2B231F] p-2.5">
                  <div className="text-lg font-bold text-[#FAF6EE]">
                    {CLOTHING_DEFS.length + HAIR_DEFS.length}
                  </div>
                  <div className="text-[11px] text-[#B8A699]">Wearables</div>
                </div>
              </div>

              <label className="block">
                <span className="mb-1 block text-[#C8B8AB]">Inspect Object Schema JSON</span>
                <select
                  value={selectedDefId}
                  onChange={(e) => setSelectedDefId(e.target.value)}
                  className="mb-2 w-full rounded-lg border border-[#4C3E36] bg-[#2D2420] px-2.5 py-1.5 text-xs text-[#FAF6EE]"
                >
                  {OBJECT_DEFS.map((o) => (
                    <option key={o.id} value={o.id}>
                      {o.id} — {o.name}
                    </option>
                  ))}
                </select>
              </label>

              <pre className="meadow-scroll max-h-72 overflow-auto rounded-xl border border-[#3E322C] bg-[#1A1512] p-3 font-mono text-[11px] text-[#E6D6C3]">
                {JSON.stringify(activeDef, null, 2)}
              </pre>
            </>
          )}

          {tab === 'assets' && (
            <>
              {/* Audit Summary */}
              <div className="grid grid-cols-4 gap-2 font-mono-tabular">
                <div className="rounded-lg border border-[#3E322C] bg-[#2B231F] p-2.5">
                  <div className="text-lg font-bold text-[#84C77D]">
                    {assetAudit.flowImportedCount}
                  </div>
                  <div className="text-[11px] text-[#B8A699]">Flow Imported</div>
                </div>
                <div className="rounded-lg border border-[#3E322C] bg-[#2B231F] p-2.5">
                  <div className="text-lg font-bold text-[#E6D6C3]">
                    {assetAudit.proceduralReadyCount}
                  </div>
                  <div className="text-[11px] text-[#B8A699]">Procedural</div>
                </div>
                <div className="rounded-lg border border-[#3E322C] bg-[#2B231F] p-2.5">
                  <div className="text-lg font-bold text-[#FAF6EE]">
                    {assetAudit.missingAssetIds.length}
                  </div>
                  <div className="text-[11px] text-[#B8A699]">Missing Refs</div>
                </div>
                <div className="rounded-lg border border-[#3E322C] bg-[#2B231F] p-2.5">
                  <div className="text-lg font-bold text-[#D99B43]">
                    {assetAudit.unusedAssetIds.length}
                  </div>
                  <div className="text-[11px] text-[#B8A699]">Unbound / Planned</div>
                </div>
              </div>

              {/* Interactive Nine-Slice Scaling Sandbox */}
              <div className="rounded-xl border border-[#3E322C] bg-[#2B231F] p-3">
                <div className="mb-2 flex items-center justify-between">
                  <h3 className="font-semibold text-[#FAF6EE]">Live Nine-Slice UI Validator</h3>
                  <select
                    aria-label="Nine-slice family"
                    value={nsFamily}
                    onChange={(e) => setNsFamily(e.target.value as NineSliceFamilyId)}
                    className="rounded-md border border-[#4C3E36] bg-[#1F1A17] px-2 py-1 text-[11px] text-[#FAF6EE]"
                  >
                    {NINE_SLICE_LIST.map((ns) => (
                      <option key={ns.id} value={ns.id}>
                        {ns.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="mb-3 grid grid-cols-2 gap-2">
                  <label>
                    <span className="font-mono-tabular text-[11px] text-[#B8A699]">
                      Width: {nsWidth}px
                    </span>
                    <input
                      type="range"
                      min={120}
                      max={440}
                      value={nsWidth}
                      onChange={(e) => setNsWidth(Number(e.target.value))}
                      className="w-full accent-[#D99B43]"
                    />
                  </label>
                  <label>
                    <span className="font-mono-tabular text-[11px] text-[#B8A699]">
                      Height: {nsHeight}px
                    </span>
                    <input
                      type="range"
                      min={64}
                      max={180}
                      value={nsHeight}
                      onChange={(e) => setNsHeight(Number(e.target.value))}
                      className="w-full accent-[#D99B43]"
                    />
                  </label>
                </div>

                <div className="flex justify-center overflow-auto rounded-lg bg-[#1A1512] p-4">
                  <NineSlicePanel
                    family={nsFamily}
                    style={{ width: nsWidth, height: nsHeight }}
                    className="flex items-center justify-center p-4 text-center"
                  >
                    <span
                      className={`text-xs font-semibold ${
                        nsFamily === 'handcrafted_wood' || nsFamily === 'neutral_utility'
                          ? 'text-[#FAF6EE]'
                          : 'text-[#3B2B23]'
                      }`}
                    >
                      Corners intact · {nsWidth}×{nsHeight}px
                    </span>
                  </NineSlicePanel>
                </div>
              </div>

              {/* Searchable Asset Registry */}
              <div>
                <input
                  type="text"
                  value={assetQuery}
                  onChange={(e) => setAssetQuery(e.target.value)}
                  placeholder="Filter asset registry by ID, file, or Flow batch..."
                  aria-label="Filter asset registry"
                  className="mb-2 w-full rounded-lg border border-[#4C3E36] bg-[#1C1714] px-3 py-1.5 text-xs text-[#FAF6EE]"
                />
                <div className="max-h-72 space-y-1.5 overflow-y-auto">
                  {filteredAssets.map((asset) => (
                    <div
                      key={asset.id}
                      className="flex items-center gap-3 rounded-lg border border-[#3E322C] bg-[#2B231F] px-3 py-2"
                    >
                      {asset.status === 'flow_imported' && (
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-md border border-[#4C3E36] bg-[#FAF3E6] p-1">
                          <img
                            src={asset.path}
                            alt={asset.id}
                            loading="lazy"
                            className="max-h-full max-w-full object-contain"
                          />
                        </div>
                      )}
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="truncate font-mono text-[11px] font-semibold text-[#FAF6EE]">
                            {asset.id}
                          </span>
                          <span
                            className={`shrink-0 font-mono text-[10px] ${
                              asset.status === 'flow_imported'
                                ? 'text-[#84C77D]'
                                : 'text-[#D99B43]'
                            }`}
                          >
                            {asset.width}×{asset.height} · {asset.status}
                          </span>
                        </div>
                        <p className="mt-0.5 truncate text-[11px] text-[#B8A699]">
                          {asset.sourceBatch} · {asset.path}
                        </p>
                        {asset.originalPath && (
                          <p className="mt-0.5 truncate font-mono text-[10px] text-[#8E7B6D]">
                            Original preserved: {asset.originalPath}
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}

          {tab === 'packages' && (
            <>
              <div className="rounded-xl border border-[#3E322C] bg-[#2B231F] p-3.5">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <h3 className="font-semibold text-[#FAF6EE]">Export Content Package</h3>
                    <p className="text-[11px] text-[#B8A699]">
                      Bundles definitions & asset manifest (schema v1) for modding/expansion
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleExportPackage}
                    className="flex items-center gap-1.5 rounded-lg bg-[#D99B43] px-3 py-1.5 font-semibold text-[#231D1A] hover:bg-[#E4AC5A] whitespace-nowrap"
                  >
                    <Download className="h-3.5 w-3.5" />
                    Export JSON
                  </button>
                </div>
              </div>

              <div className="rounded-xl border border-[#3E322C] bg-[#2B231F] p-3.5">
                <h3 className="mb-2 font-semibold text-[#FAF6EE]">
                  Validate Imported Content Package
                </h3>
                <textarea
                  rows={5}
                  value={pkgInput}
                  onChange={(e) => setPkgInput(e.target.value)}
                  placeholder='Paste a ContentPackage JSON (checks duplicate IDs, schema version, and missing asset references)...'
                  aria-label="Content package JSON input"
                  className="w-full rounded-lg border border-[#4C3E36] bg-[#1A1512] p-2.5 font-mono text-[11px] text-[#FAF6EE]"
                />
                <div className="mt-2 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() =>
                      setPkgInput(
                        JSON.stringify(
                          {
                            packageId: 'sample_bakery_pack',
                            name: 'Sample Bakery Pack',
                            version: '1.0.0',
                            schemaVersion: 1,
                            exportedAt: new Date().toISOString(),
                            objects: [{ id: 'furn_pastry_case', assetId: 'asset_furn_tea_cart' }],
                            clothing: [],
                            hair: [],
                            assets: [],
                          },
                          null,
                          2,
                        ),
                      )
                    }
                    className="text-[11px] text-[#D99B43] underline"
                  >
                    Load Sample Pack
                  </button>
                  <button
                    type="button"
                    onClick={handleValidatePackage}
                    className="flex items-center gap-1.5 rounded-lg border border-[#4C3E36] bg-[#3A2F2A] px-3 py-1.5 font-semibold text-[#FAF6EE] hover:bg-[#493B35]"
                  >
                    <Box className="h-3.5 w-3.5" />
                    Validate Package
                  </button>
                </div>

                {pkgReport && (
                  <div
                    className={`mt-3 rounded-lg border p-2.5 text-[11px] ${
                      pkgReport.valid
                        ? 'border-[#5D8B57] bg-[#223220] text-[#B8E6B2]'
                        : 'border-[#C86D51] bg-[#361E18] text-[#F2B5A2]'
                    }`}
                  >
                    <p className="font-semibold">
                      {pkgReport.valid
                        ? 'Package passed all schema & reference checks.'
                        : 'Package validation failed:'}
                    </p>
                    {pkgReport.errors.map((e, idx) => (
                      <p key={idx}>· {e}</p>
                    ))}
                    {pkgReport.warnings.map((w, idx) => (
                      <p key={idx}>Warning: {w}</p>
                    ))}
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      </NineSlicePanel>
    </aside>
  );
}

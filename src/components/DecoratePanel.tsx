import {
  Copy,
  FlipHorizontal2,
  Layers,
  Lock,
  Plus,
  Redo2,
  Search,
  Trash2,
  Undo2,
  Unlock,
  X,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import {
  FLOOR_STYLES,
  OBJECT_DEFS,
  OBJECT_DEF_MAP,
  WALL_STYLES,
} from '../domain/definitions';
import type { ObjectCategory, ObjectInstance, RoomInstance } from '../domain/types';
import { NineSlicePanel } from './NineSlicePanel';

interface DecoratePanelProps {
  room: RoomInstance;
  selectedObject: ObjectInstance | null;
  canUndo: boolean;
  canRedo: boolean;
  onPlaceObject: (defId: string) => void;
  onUpdateObject: (objectId: string, updater: (o: ObjectInstance) => void) => void;
  onDuplicateObject: (objectId: string) => void;
  onDeleteObject: (objectId: string) => void;
  onUpdateRoomStyle: (patch: { wallStyleId?: string; floorStyleId?: string }) => void;
  onUndo: () => void;
  onRedo: () => void;
  onClose: () => void;
}

const CATEGORIES: Array<{ id: 'all' | ObjectCategory; label: string }> = [
  { id: 'all', label: 'All' },
  { id: 'seating', label: 'Seating' },
  { id: 'tables', label: 'Tables' },
  { id: 'storage', label: 'Storage' },
  { id: 'kitchen', label: 'Kitchen' },
  { id: 'bedroom', label: 'Bedroom' },
  { id: 'lighting', label: 'Lighting' },
  { id: 'plants', label: 'Plants' },
  { id: 'decor', label: 'Decor' },
  { id: 'handheld', label: 'Props' },
];

export function DecoratePanel({
  room,
  selectedObject,
  canUndo,
  canRedo,
  onPlaceObject,
  onUpdateObject,
  onDuplicateObject,
  onDeleteObject,
  onUpdateRoomStyle,
  onUndo,
  onRedo,
  onClose,
}: DecoratePanelProps) {
  const [tab, setTab] = useState<'furniture' | 'room'>('furniture');
  const [category, setCategory] = useState<'all' | ObjectCategory>('all');
  const [query, setQuery] = useState('');

  const filteredDefs = useMemo(() => {
    const q = query.trim().toLowerCase();
    return OBJECT_DEFS.filter((def) => {
      if (category !== 'all' && def.category !== category) return false;
      if (q && !def.name.toLowerCase().includes(q) && !def.tags.some((t) => t.includes(q))) {
        return false;
      }
      return true;
    });
  }, [category, query]);

  const selectedDef = selectedObject ? OBJECT_DEF_MAP[selectedObject.defId] : null;

  return (
    <aside
      aria-label="Room Decorate Panel"
      className="pointer-events-auto fixed top-16 right-3 bottom-22 z-20 flex w-80 max-w-[calc(100vw-24px)] flex-col"
    >
      <NineSlicePanel family="warm_illustrated" className="flex h-full flex-col overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#DFD0B8] px-4 py-3">
          <div>
            <h2 className="font-display text-lg font-bold text-[#3B2B23]">Room Editor</h2>
            <p className="text-xs text-[#705A4D]">Drag furniture in the room to arrange</p>
          </div>
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={onUndo}
              disabled={!canUndo}
              aria-label="Undo room edit"
              className="rounded-lg border border-[#D4C3AA] bg-[#FFFBF3] p-1.5 text-[#3B2B23] hover:bg-[#EFE5D3] disabled:opacity-40"
            >
              <Undo2 className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={onRedo}
              disabled={!canRedo}
              aria-label="Redo room edit"
              className="rounded-lg border border-[#D4C3AA] bg-[#FFFBF3] p-1.5 text-[#3B2B23] hover:bg-[#EFE5D3] disabled:opacity-40"
            >
              <Redo2 className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close Room Editor"
              className="ml-1 rounded-lg border border-[#D4C3AA] bg-[#FFFBF3] p-1.5 text-[#3B2B23] hover:bg-[#EFE5D3]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Selected Object Inspector Bar */}
        {selectedObject && selectedDef && (
          <div className="border-b border-[#DFD0B8] bg-[#F2E8D5] px-4 py-3">
            <div className="mb-2 flex items-center justify-between gap-2">
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-[#3B2B23]">{selectedDef.name}</p>
                <p className="text-xs text-[#705A4D]">
                  {selectedDef.placementLayer} · {selectedObject.config.locked ? 'Locked' : 'Movable'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onDeleteObject(selectedObject.id)}
                aria-label={`Delete ${selectedDef.name}`}
                className="rounded-lg border border-[#C86D51] bg-[#FFF8F5] p-1.5 text-[#A8553B] hover:bg-[#FCE8E1]"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>

            {/* Material / Color Variants */}
            <div className="mb-2.5 flex flex-wrap items-center gap-1.5">
              {selectedDef.variants.map((v) => {
                const active = selectedObject.config.variantId === v.id;
                return (
                  <button
                    key={v.id}
                    type="button"
                    title={v.name}
                    aria-label={`Select finish ${v.name}`}
                    onClick={() =>
                      onUpdateObject(selectedObject.id, (o) => {
                        o.config.variantId = v.id;
                      })
                    }
                    className={`h-6 w-6 rounded-full border-2 transition-transform ${
                      active ? 'scale-110 border-[#3B2B23]' : 'border-[#FAF6EE]'
                    }`}
                    style={{ backgroundColor: v.primaryColor }}
                  />
                );
              })}
            </div>

            {/* Object Quick Actions */}
            <div className="grid grid-cols-4 gap-1.5">
              <button
                type="button"
                onClick={() =>
                  onUpdateObject(selectedObject.id, (o) => {
                    o.config.flipped = !o.config.flipped;
                  })
                }
                className="flex items-center justify-center gap-1 rounded-lg border border-[#C9B69B] bg-[#FFFBF3] px-2 py-1.5 text-xs font-medium text-[#3B2B23] hover:bg-[#EFE5D3] whitespace-nowrap"
              >
                <FlipHorizontal2 className="h-3.5 w-3.5" />
                Flip
              </button>
              <button
                type="button"
                onClick={() => onDuplicateObject(selectedObject.id)}
                className="flex items-center justify-center gap-1 rounded-lg border border-[#C9B69B] bg-[#FFFBF3] px-2 py-1.5 text-xs font-medium text-[#3B2B23] hover:bg-[#EFE5D3] whitespace-nowrap"
              >
                <Copy className="h-3.5 w-3.5" />
                Copy
              </button>
              <button
                type="button"
                onClick={() =>
                  onUpdateObject(selectedObject.id, (o) => {
                    o.config.locked = !o.config.locked;
                  })
                }
                className="flex items-center justify-center gap-1 rounded-lg border border-[#C9B69B] bg-[#FFFBF3] px-2 py-1.5 text-xs font-medium text-[#3B2B23] hover:bg-[#EFE5D3] whitespace-nowrap"
              >
                {selectedObject.config.locked ? (
                  <Lock className="h-3.5 w-3.5" />
                ) : (
                  <Unlock className="h-3.5 w-3.5" />
                )}
                {selectedObject.config.locked ? 'Unlock' : 'Lock'}
              </button>
              <button
                type="button"
                onClick={() =>
                  onUpdateObject(selectedObject.id, (o) => {
                    o.config.layerBias = o.config.layerBias >= 10 ? -10 : o.config.layerBias + 10;
                  })
                }
                className="flex items-center justify-center gap-1 rounded-lg border border-[#C9B69B] bg-[#FFFBF3] px-2 py-1.5 text-xs font-medium text-[#3B2B23] hover:bg-[#EFE5D3] whitespace-nowrap"
              >
                <Layers className="h-3.5 w-3.5" />
                Depth
              </button>
            </div>
          </div>
        )}

        {/* Mode Switcher Tabs */}
        <div className="flex gap-1 border-b border-[#DFD0B8] bg-[#F6EFE2] p-2">
          <button
            type="button"
            onClick={() => setTab('furniture')}
            className={`flex-1 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
              tab === 'furniture'
                ? 'bg-[#6B4E3D] text-[#FFFDF9]'
                : 'text-[#5A463B] hover:bg-[#E9DEC9]'
            }`}
          >
            Furniture & Props
          </button>
          <button
            type="button"
            onClick={() => setTab('room')}
            className={`flex-1 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
              tab === 'room'
                ? 'bg-[#6B4E3D] text-[#FFFDF9]'
                : 'text-[#5A463B] hover:bg-[#E9DEC9]'
            }`}
          >
            Walls & Floors
          </button>
        </div>

        {/* Catalogue Body */}
        <div className="meadow-scroll flex-1 overflow-y-auto p-3">
          {tab === 'furniture' ? (
            <>
              <div className="relative mb-2.5">
                <Search className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-[#705A4D]" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search furniture or props..."
                  aria-label="Search furniture catalogue"
                  className="w-full rounded-lg border border-[#D4C3AA] bg-[#FFFBF3] py-1.5 pr-3 pl-8 text-xs text-[#3B2B23] placeholder-[#8E7768] focus:border-[#6B4E3D] focus:outline-none"
                />
              </div>

              <div className="mb-3 flex flex-wrap gap-1">
                {CATEGORIES.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setCategory(c.id)}
                    className={`rounded-md px-2 py-1 text-xs font-medium transition-colors whitespace-nowrap ${
                      category === c.id
                        ? 'bg-[#C86D51] text-[#FFFDF9]'
                        : 'bg-[#EFE5D3] text-[#5A463B] hover:bg-[#E5D7BF]'
                    }`}
                  >
                    {c.label}
                  </button>
                ))}
              </div>

              <div className="space-y-2">
                {filteredDefs.map((def) => (
                  <div
                    key={def.id}
                    className="flex items-center justify-between gap-2 rounded-xl border border-[#DFD0B8] bg-[#FFFBF3] px-3 py-2.5"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span
                          aria-hidden="true"
                          className="h-3.5 w-3.5 shrink-0 rounded-sm border border-[#3B2B23]"
                          style={{ backgroundColor: def.variants[0]?.primaryColor ?? '#7D9B76' }}
                        />
                        <p className="truncate text-sm font-semibold text-[#3B2B23]">{def.name}</p>
                      </div>
                      <p className="mt-0.5 text-xs text-[#705A4D]">
                        {def.capabilities.slice(0, 3).join(' · ')}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onPlaceObject(def.id)}
                      aria-label={`Place ${def.name}`}
                      className="flex shrink-0 items-center gap-1 rounded-lg border border-[#3B2B23] bg-[#6C8B67] px-2.5 py-1.5 text-xs font-semibold text-[#FFFDF9] hover:bg-[#577453] whitespace-nowrap"
                    >
                      <Plus className="h-3.5 w-3.5" />
                      Place
                    </button>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <div className="space-y-4">
              <div>
                <h3 className="mb-2 text-xs font-semibold text-[#705A4D]">Wall Finishes</h3>
                <div className="space-y-1.5">
                  {WALL_STYLES.map((w) => {
                    const active = room.wallStyleId === w.id;
                    return (
                      <button
                        key={w.id}
                        type="button"
                        onClick={() => onUpdateRoomStyle({ wallStyleId: w.id })}
                        className={`flex w-full items-center justify-between rounded-xl border px-3 py-2 text-left text-sm transition-colors ${
                          active
                            ? 'border-[#3B2B23] bg-[#EFE5D3] font-semibold text-[#3B2B23]'
                            : 'border-[#DFD0B8] bg-[#FFFBF3] text-[#5A463B] hover:bg-[#F4ECDC]'
                        }`}
                      >
                        <span className="flex items-center gap-2.5">
                          <span
                            className="h-5 w-5 rounded-md border border-[#3B2B23]"
                            style={{ backgroundColor: w.baseColor }}
                          />
                          {w.name}
                        </span>
                        <span className="text-xs text-[#705A4D]">{w.pattern}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <h3 className="mb-2 text-xs font-semibold text-[#705A4D]">Floor Materials</h3>
                <div className="space-y-1.5">
                  {FLOOR_STYLES.map((f) => {
                    const active = room.floorStyleId === f.id;
                    return (
                      <button
                        key={f.id}
                        type="button"
                        onClick={() => onUpdateRoomStyle({ floorStyleId: f.id })}
                        className={`flex w-full items-center justify-between rounded-xl border px-3 py-2 text-left text-sm transition-colors ${
                          active
                            ? 'border-[#3B2B23] bg-[#EFE5D3] font-semibold text-[#3B2B23]'
                            : 'border-[#DFD0B8] bg-[#FFFBF3] text-[#5A463B] hover:bg-[#F4ECDC]'
                        }`}
                      >
                        <span className="flex items-center gap-2.5">
                          <span
                            className="h-5 w-5 rounded-md border border-[#3B2B23]"
                            style={{ backgroundColor: f.baseColor }}
                          />
                          {f.name}
                        </span>
                        <span className="text-xs text-[#705A4D]">{f.pattern.replace('_', ' ')}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </div>
      </NineSlicePanel>
    </aside>
  );
}

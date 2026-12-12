import { BookmarkPlus, Copy, Plus, Trash2, X } from 'lucide-react';
import { useState } from 'react';
import {
  BODY_DEFS,
  CLOTHING_DEFS,
  EYE_COLORS,
  FABRIC_SWATCHES,
  HAIR_COLORS,
  HAIR_DEFS,
  OUTFIT_PRESETS,
  SKIN_TONES,
} from '../domain/definitions';
import type {
  CharacterExpression,
  CharacterInstance,
  ClothingSlot,
  HeadShapeId,
  OutfitPresetDef,
} from '../domain/types';
import { validateCharacterAppearance } from '../domain/validation';
import { CharacterPreviewCanvas } from './CharacterPreviewCanvas';
import { NineSlicePanel } from './NineSlicePanel';

interface CharacterStudioModalProps {
  characters: CharacterInstance[];
  activeCharacterId: string;
  initialTab?: 'identity' | 'face' | 'wardrobe';
  onSelectCharacter: (id: string) => void;
  onUpdateCharacter: (id: string, updater: (c: CharacterInstance) => void) => void;
  onCreateCharacter: () => void;
  onDuplicateCharacter: (id: string) => void;
  onDeleteCharacter: (id: string) => void;
  onClose: () => void;
}

export function CharacterStudioModal({
  characters,
  activeCharacterId,
  initialTab = 'identity',
  onSelectCharacter,
  onUpdateCharacter,
  onCreateCharacter,
  onDuplicateCharacter,
  onDeleteCharacter,
  onClose,
}: CharacterStudioModalProps) {
  const [tab, setTab] = useState<'identity' | 'face' | 'wardrobe'>(initialTab);
  const [wardrobeSlot, setWardrobeSlot] = useState<ClothingSlot>('top');
  const [outfitName, setOutfitName] = useState('');

  const char = characters.find((c) => c.id === activeCharacterId) ?? characters[0];
  if (!char) return null;

  const validation = validateCharacterAppearance(char.appearance);

  const patchAppearance = (patch: Partial<CharacterInstance['appearance']>) => {
    onUpdateCharacter(char.id, (c) => {
      c.appearance = { ...c.appearance, ...patch };
    });
  };

  const applyPreset = (preset: OutfitPresetDef) => {
    patchAppearance({
      topId: preset.topId,
      topColor: preset.topColor,
      bottomId: preset.bottomId,
      bottomColor: preset.bottomColor,
      shoesId: preset.shoesId,
      shoesColor: preset.shoesColor,
      accessoryId: preset.accessoryId,
      accessoryColor: preset.accessoryColor,
    });
  };

  const saveCurrentOutfit = () => {
    const label = outfitName.trim() || `Saved Look ${char.savedOutfits.length + 1}`;
    const newPreset: OutfitPresetDef = {
      id: `saved_${Date.now().toString(36)}`,
      name: label,
      topId: char.appearance.topId,
      topColor: char.appearance.topColor,
      bottomId: char.appearance.bottomId,
      bottomColor: char.appearance.bottomColor,
      shoesId: char.appearance.shoesId,
      shoesColor: char.appearance.shoesColor,
      accessoryId: char.appearance.accessoryId,
      accessoryColor: char.appearance.accessoryColor,
    };
    onUpdateCharacter(char.id, (c) => {
      c.savedOutfits = [...c.savedOutfits, newPreset];
    });
    setOutfitName('');
  };

  const slotItems = CLOTHING_DEFS.filter((c) => c.slot === wardrobeSlot);
  const currentSlotColor =
    wardrobeSlot === 'top'
      ? char.appearance.topColor
      : wardrobeSlot === 'bottom'
        ? char.appearance.bottomColor
        : wardrobeSlot === 'shoes'
          ? char.appearance.shoesColor
          : char.appearance.accessoryColor;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Character Creator and Wardrobe"
      className="pointer-events-auto fixed inset-0 z-40 flex items-center justify-center bg-[#261C17]/75 p-4"
    >
      <NineSlicePanel
        family="warm_illustrated"
        className="flex max-h-[88vh] w-full max-w-4xl flex-col overflow-hidden"
      >
        {/* Top Bar */}
        <div className="flex items-center justify-between border-b border-[#DFD0B8] px-6 py-4">
          <div>
            <h2 className="font-display text-2xl font-bold text-[#3B2B23]">
              Character Studio & Wardrobe
            </h2>
            <p className="text-xs text-[#705A4D]">
              Modular 12-layer character composition · Changes update live in the room
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Character Studio"
            className="rounded-lg border border-[#C9B69B] bg-[#FFFBF3] p-2 text-[#3B2B23] hover:bg-[#EFE5D3]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body Split */}
        <div className="grid min-h-0 flex-1 grid-cols-1 overflow-hidden md:grid-cols-[260px_1fr]">
          {/* Left: Character Roster & Live Canvas Preview */}
          <div className="meadow-scroll flex flex-col items-center gap-3 overflow-y-auto border-b border-[#DFD0B8] bg-[#F3EAD8] p-4 md:border-r md:border-b-0">
            <CharacterPreviewCanvas character={char} width={212} height={240} scale={1.32} />

            <div className="flex w-full items-center justify-between gap-1.5">
              <button
                type="button"
                onClick={onCreateCharacter}
                className="flex flex-1 items-center justify-center gap-1 rounded-lg border border-[#3B2B23] bg-[#6C8B67] px-2.5 py-1.5 text-xs font-semibold text-[#FFFDF9] hover:bg-[#577453] whitespace-nowrap"
              >
                <Plus className="h-3.5 w-3.5" />
                New
              </button>
              <button
                type="button"
                onClick={() => onDuplicateCharacter(char.id)}
                className="flex items-center justify-center gap-1 rounded-lg border border-[#C9B69B] bg-[#FFFBF3] px-2.5 py-1.5 text-xs font-semibold text-[#3B2B23] hover:bg-[#EFE5D3] whitespace-nowrap"
              >
                <Copy className="h-3.5 w-3.5" />
                Copy
              </button>
              <button
                type="button"
                disabled={characters.length <= 1}
                onClick={() => onDeleteCharacter(char.id)}
                aria-label={`Delete ${char.name}`}
                className="rounded-lg border border-[#C86D51] bg-[#FFF8F5] p-1.5 text-[#A8553B] hover:bg-[#FCE8E1] disabled:opacity-40"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* Roster List */}
            <div className="w-full space-y-1.5">
              <p className="text-xs font-semibold text-[#705A4D]">
                Residents ({characters.length})
              </p>
              {characters.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => onSelectCharacter(c.id)}
                  className={`flex w-full items-center justify-between rounded-xl border px-3 py-2 text-left text-sm transition-colors ${
                    c.id === char.id
                      ? 'border-[#3B2B23] bg-[#FFFDF8] font-semibold text-[#3B2B23]'
                      : 'border-[#DFD0B8] bg-[#FAF4E8] text-[#5A463B] hover:bg-[#FFFBF3]'
                  }`}
                >
                  <span className="truncate">{c.name}</span>
                  <span
                    aria-hidden="true"
                    className="h-3.5 w-3.5 shrink-0 rounded-full border border-[#3B2B23]"
                    style={{ backgroundColor: c.appearance.topColor }}
                  />
                </button>
              ))}
            </div>

            {!validation.valid && (
              <div className="w-full rounded-lg border border-[#C86D51] bg-[#FCE8E1] p-2 text-xs text-[#7D2E1A]">
                {validation.errors[0]}
              </div>
            )}
          </div>

          {/* Right: Tabs & Controls */}
          <div className="flex min-h-0 flex-col overflow-hidden">
            <div className="flex gap-1.5 border-b border-[#DFD0B8] bg-[#F7EFE1] px-5 py-2.5">
              {(
                [
                  ['identity', 'Identity & Body'],
                  ['face', 'Face & Hair'],
                  ['wardrobe', 'Wardrobe & Outfits'],
                ] as const
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setTab(id)}
                  className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                    tab === id
                      ? 'bg-[#6B4E3D] text-[#FFFDF9]'
                      : 'text-[#5A463B] hover:bg-[#E9DEC9]'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            <div className="meadow-scroll flex-1 space-y-5 overflow-y-auto p-5">
              {tab === 'identity' && (
                <>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <label className="block">
                      <span className="mb-1 block text-xs font-semibold text-[#705A4D]">
                        Character Name
                      </span>
                      <input
                        type="text"
                        value={char.name}
                        onChange={(e) =>
                          onUpdateCharacter(char.id, (c) => {
                            c.name = e.target.value;
                          })
                        }
                        className="w-full rounded-lg border border-[#D4C3AA] bg-[#FFFBF3] px-3 py-2 text-sm text-[#3B2B23] focus:border-[#6B4E3D] focus:outline-none"
                      />
                    </label>

                    <label className="block">
                      <span className="mb-1 block text-xs font-semibold text-[#705A4D]">
                        Expression Mood
                      </span>
                      <select
                        value={char.runtime.expression}
                        onChange={(e) =>
                          onUpdateCharacter(char.id, (c) => {
                            c.runtime.expression = e.target.value as CharacterExpression;
                          })
                        }
                        className="w-full rounded-lg border border-[#D4C3AA] bg-[#FFFBF3] px-3 py-2 text-sm text-[#3B2B23]"
                      >
                        <option value="happy">Happy</option>
                        <option value="calm">Calm</option>
                        <option value="excited">Excited</option>
                        <option value="curious">Curious</option>
                        <option value="sleepy">Sleepy</option>
                      </select>
                    </label>
                  </div>

                  <label className="block">
                    <span className="mb-1 block text-xs font-semibold text-[#705A4D]">
                      Personality & Story Note
                    </span>
                    <input
                      type="text"
                      value={char.personality}
                      onChange={(e) =>
                        onUpdateCharacter(char.id, (c) => {
                          c.personality = e.target.value;
                        })
                      }
                      className="w-full rounded-lg border border-[#D4C3AA] bg-[#FFFBF3] px-3 py-2 text-sm text-[#3B2B23]"
                    />
                  </label>

                  <div>
                    <p className="mb-2 text-xs font-semibold text-[#705A4D]">Body Silhouette</p>
                    <div className="grid grid-cols-3 gap-2">
                      {BODY_DEFS.map((b) => (
                        <button
                          key={b.id}
                          type="button"
                          onClick={() => patchAppearance({ bodyId: b.id })}
                          className={`rounded-xl border px-3 py-2.5 text-left text-xs transition-colors ${
                            char.appearance.bodyId === b.id
                              ? 'border-[#3B2B23] bg-[#EFE5D3] font-semibold text-[#3B2B23]'
                              : 'border-[#DFD0B8] bg-[#FFFBF3] text-[#5A463B] hover:bg-[#F5EDE0]'
                          }`}
                        >
                          <div className="font-semibold">{b.name}</div>
                          <div className="mt-0.5 text-[11px] text-[#705A4D]">
                            Scale {b.heightScale.toFixed(2)}x
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <p className="mb-2 text-xs font-semibold text-[#705A4D]">Skin Tone</p>
                    <div className="flex flex-wrap gap-2">
                      {SKIN_TONES.map((s) => (
                        <button
                          key={s.id}
                          type="button"
                          title={s.name}
                          aria-label={`Skin tone ${s.name}`}
                          onClick={() => patchAppearance({ skinTone: s.hex })}
                          className={`h-8 w-8 rounded-full border-2 transition-transform ${
                            char.appearance.skinTone === s.hex
                              ? 'scale-110 border-[#3B2B23]'
                              : 'border-[#DFD0B8]'
                          }`}
                          style={{ backgroundColor: s.hex }}
                        />
                      ))}
                    </div>
                  </div>
                </>
              )}

              {tab === 'face' && (
                <>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <p className="mb-2 text-xs font-semibold text-[#705A4D]">Head Shape</p>
                      <div className="flex flex-wrap gap-1.5">
                        {(
                          [
                            ['head_oval', 'Oval'],
                            ['head_round', 'Round'],
                            ['head_soft_square', 'Soft Square'],
                          ] as Array<[HeadShapeId, string]>
                        ).map(([id, label]) => (
                          <button
                            key={id}
                            type="button"
                            onClick={() => patchAppearance({ headShape: id })}
                            className={`rounded-lg border px-3 py-1.5 text-xs font-medium ${
                              char.appearance.headShape === id
                                ? 'border-[#3B2B23] bg-[#6B4E3D] text-[#FFFDF9]'
                                : 'border-[#DFD0B8] bg-[#FFFBF3] text-[#5A463B]'
                            }`}
                          >
                            {label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <p className="mb-2 text-xs font-semibold text-[#705A4D]">Eye Color</p>
                      <div className="flex flex-wrap gap-2">
                        {EYE_COLORS.map((ec) => (
                          <button
                            key={ec.id}
                            type="button"
                            aria-label={`Eye color ${ec.name}`}
                            onClick={() => patchAppearance({ eyeColor: ec.hex })}
                            className={`h-7 w-7 rounded-full border-2 ${
                              char.appearance.eyeColor === ec.hex
                                ? 'scale-110 border-[#3B2B23]'
                                : 'border-[#DFD0B8]'
                            }`}
                            style={{ backgroundColor: ec.hex }}
                          />
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <p className="mb-2 text-xs font-semibold text-[#705A4D]">Eye Style</p>
                      <div className="flex flex-wrap gap-1.5">
                        {(['round', 'almond', 'wide', 'happy_arc'] as const).map((shape) => (
                          <button
                            key={shape}
                            type="button"
                            onClick={() => patchAppearance({ eyeShape: shape })}
                            className={`rounded-lg border px-2.5 py-1 text-xs font-medium capitalize ${
                              char.appearance.eyeShape === shape
                                ? 'border-[#3B2B23] bg-[#6B4E3D] text-[#FFFDF9]'
                                : 'border-[#DFD0B8] bg-[#FFFBF3] text-[#5A463B]'
                            }`}
                          >
                            {shape.replace('_', ' ')}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <p className="mb-2 text-xs font-semibold text-[#705A4D]">Mouth Style</p>
                      <div className="flex flex-wrap gap-1.5">
                        {(['smile', 'grin', 'cat_smile', 'calm', 'open_joy'] as const).map((m) => (
                          <button
                            key={m}
                            type="button"
                            onClick={() => patchAppearance({ mouthStyle: m })}
                            className={`rounded-lg border px-2.5 py-1 text-xs font-medium capitalize ${
                              char.appearance.mouthStyle === m
                                ? 'border-[#3B2B23] bg-[#6B4E3D] text-[#FFFDF9]'
                                : 'border-[#DFD0B8] bg-[#FFFBF3] text-[#5A463B]'
                            }`}
                          >
                            {m.replace('_', ' ')}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div>
                    <p className="mb-2 text-xs font-semibold text-[#705A4D]">Hairstyle</p>
                    <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                      {HAIR_DEFS.map((h) => (
                        <button
                          key={h.id}
                          type="button"
                          onClick={() => patchAppearance({ hairId: h.id })}
                          className={`rounded-xl border px-3 py-2 text-left text-xs font-medium transition-colors ${
                            char.appearance.hairId === h.id
                              ? 'border-[#3B2B23] bg-[#EFE5D3] font-semibold text-[#3B2B23]'
                              : 'border-[#DFD0B8] bg-[#FFFBF3] text-[#5A463B] hover:bg-[#F5EDE0]'
                          }`}
                        >
                          {h.name}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <p className="mb-2 text-xs font-semibold text-[#705A4D]">Hair Color</p>
                    <div className="flex flex-wrap gap-2">
                      {HAIR_COLORS.map((hc) => (
                        <button
                          key={hc.id}
                          type="button"
                          title={hc.name}
                          aria-label={`Hair color ${hc.name}`}
                          onClick={() => patchAppearance({ hairColor: hc.hex })}
                          className={`h-7 w-7 rounded-full border-2 ${
                            char.appearance.hairColor === hc.hex
                              ? 'scale-110 border-[#3B2B23]'
                              : 'border-[#DFD0B8]'
                          }`}
                          style={{ backgroundColor: hc.hex }}
                        />
                      ))}
                    </div>
                  </div>
                </>
              )}

              {tab === 'wardrobe' && (
                <>
                  {/* Outfit Presets & Saved Looks */}
                  <div>
                    <p className="mb-2 text-xs font-semibold text-[#705A4D]">
                      Outfit Presets & Saved Looks
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {[...OUTFIT_PRESETS, ...char.savedOutfits].map((preset) => (
                        <button
                          key={preset.id}
                          type="button"
                          onClick={() => applyPreset(preset)}
                          className="flex items-center gap-2 rounded-lg border border-[#D4C3AA] bg-[#FFFBF3] px-3 py-1.5 text-xs font-semibold text-[#3B2B23] hover:bg-[#EFE5D3] whitespace-nowrap"
                        >
                          <span
                            className="h-3 w-3 rounded-full border border-[#3B2B23]"
                            style={{ backgroundColor: preset.topColor }}
                          />
                          {preset.name}
                        </button>
                      ))}
                    </div>

                    <div className="mt-2.5 flex gap-2">
                      <input
                        type="text"
                        value={outfitName}
                        onChange={(e) => setOutfitName(e.target.value)}
                        placeholder="Name current outfit to save..."
                        aria-label="New outfit preset name"
                        className="flex-1 rounded-lg border border-[#D4C3AA] bg-[#FFFBF3] px-3 py-1.5 text-xs text-[#3B2B23]"
                      />
                      <button
                        type="button"
                        onClick={saveCurrentOutfit}
                        className="flex items-center gap-1.5 rounded-lg border border-[#3B2B23] bg-[#C86D51] px-3 py-1.5 text-xs font-semibold text-[#FFFDF9] hover:bg-[#B25A40] whitespace-nowrap"
                      >
                        <BookmarkPlus className="h-3.5 w-3.5" />
                        Save Outfit
                      </button>
                    </div>
                  </div>

                  {/* Slot Tabs */}
                  <div className="flex gap-1.5">
                    {(
                      [
                        ['top', 'Tops'],
                        ['bottom', 'Bottoms'],
                        ['shoes', 'Shoes'],
                        ['accessory', 'Accessories'],
                      ] as Array<[ClothingSlot, string]>
                    ).map(([slot, label]) => (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setWardrobeSlot(slot)}
                        className={`rounded-lg px-3 py-1.5 text-xs font-semibold whitespace-nowrap ${
                          wardrobeSlot === slot
                            ? 'bg-[#6C8B67] text-[#FFFDF9]'
                            : 'bg-[#EFE5D3] text-[#5A463B]'
                        }`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>

                  {/* Items Grid */}
                  <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                    {wardrobeSlot === 'accessory' && (
                      <button
                        type="button"
                        onClick={() => patchAppearance({ accessoryId: null })}
                        className={`rounded-xl border px-3 py-2 text-left text-xs font-medium ${
                          char.appearance.accessoryId === null
                            ? 'border-[#3B2B23] bg-[#EFE5D3] font-semibold text-[#3B2B23]'
                            : 'border-[#DFD0B8] bg-[#FFFBF3] text-[#5A463B]'
                        }`}
                      >
                        None
                      </button>
                    )}
                    {slotItems.map((item) => {
                      const active =
                        (wardrobeSlot === 'top' && char.appearance.topId === item.id) ||
                        (wardrobeSlot === 'bottom' && char.appearance.bottomId === item.id) ||
                        (wardrobeSlot === 'shoes' && char.appearance.shoesId === item.id) ||
                        (wardrobeSlot === 'accessory' && char.appearance.accessoryId === item.id);

                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => {
                            if (wardrobeSlot === 'top') {
                              patchAppearance({ topId: item.id, topColor: item.defaultColor });
                            } else if (wardrobeSlot === 'bottom') {
                              patchAppearance({ bottomId: item.id, bottomColor: item.defaultColor });
                            } else if (wardrobeSlot === 'shoes') {
                              patchAppearance({ shoesId: item.id, shoesColor: item.defaultColor });
                            } else {
                              patchAppearance({ accessoryId: item.id, accessoryColor: item.defaultColor });
                            }
                          }}
                          className={`rounded-xl border px-3 py-2 text-left text-xs transition-colors ${
                            active
                              ? 'border-[#3B2B23] bg-[#EFE5D3] font-semibold text-[#3B2B23]'
                              : 'border-[#DFD0B8] bg-[#FFFBF3] text-[#5A463B] hover:bg-[#F5EDE0]'
                          }`}
                        >
                          <div className="font-semibold">{item.name}</div>
                          <div className="mt-0.5 text-[11px] text-[#705A4D]">{item.category}</div>
                        </button>
                      );
                    })}
                  </div>

                  {/* Fabric Color Swatches */}
                  <div>
                    <p className="mb-2 text-xs font-semibold text-[#705A4D]">
                      Customize Fabric Color
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {FABRIC_SWATCHES.map((hex) => (
                        <button
                          key={hex}
                          type="button"
                          aria-label={`Fabric color ${hex}`}
                          onClick={() => {
                            if (wardrobeSlot === 'top') patchAppearance({ topColor: hex });
                            else if (wardrobeSlot === 'bottom') patchAppearance({ bottomColor: hex });
                            else if (wardrobeSlot === 'shoes') patchAppearance({ shoesColor: hex });
                            else patchAppearance({ accessoryColor: hex });
                          }}
                          className={`h-7 w-7 rounded-full border-2 ${
                            currentSlotColor === hex
                              ? 'scale-110 border-[#3B2B23]'
                              : 'border-[#DFD0B8]'
                          }`}
                          style={{ backgroundColor: hex }}
                        />
                      ))}
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </NineSlicePanel>
    </div>
  );
}

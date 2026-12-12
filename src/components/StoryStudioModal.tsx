import { Clock, HeartHandshake, Plus, Trash2, X } from 'lucide-react';
import { useState } from 'react';
import type {
  CapabilityId,
  CharacterInstance,
  RelationshipConfig,
  RelationshipKind,
} from '../domain/types';
import { NineSlicePanel } from './NineSlicePanel';

interface StoryStudioModalProps {
  characters: CharacterInstance[];
  relationships: RelationshipConfig[];
  onAddRelationship: (rel: Omit<RelationshipConfig, 'id'>) => void;
  onRemoveRelationship: (id: string) => void;
  onUpdateCharacter: (id: string, updater: (c: CharacterInstance) => void) => void;
  onClose: () => void;
}

const RELATIONSHIP_KINDS: Array<{ id: RelationshipKind; label: string }> = [
  { id: 'roommates', label: 'Roommates' },
  { id: 'best_friends', label: 'Best Friends' },
  { id: 'family', label: 'Family' },
  { id: 'romantic', label: 'Partners' },
  { id: 'colleagues', label: 'Colleagues' },
  { id: 'neighbors', label: 'Neighbors' },
  { id: 'custom', label: 'Custom Label' },
];

const ROUTINE_ACTIVITIES: Array<{ cap: CapabilityId; label: string; tag: string }> = [
  { cap: 'make_tea', label: 'Pour Warm Tea', tag: 'tea' },
  { cap: 'read', label: 'Read a Storybook', tag: 'books' },
  { cap: 'water_plant', label: 'Water Indoor Plants', tag: 'plant' },
  { cap: 'sit', label: 'Relax on Sofa / Chair', tag: 'seating' },
  { cap: 'take_snack', label: 'Grab a Kitchen Snack', tag: 'snack' },
  { cap: 'sleep', label: 'Take an Afternoon Nap', tag: 'comfort' },
  { cap: 'admire', label: 'Admire Room & Window', tag: 'art' },
];

export function StoryStudioModal({
  characters,
  relationships,
  onAddRelationship,
  onRemoveRelationship,
  onUpdateCharacter,
  onClose,
}: StoryStudioModalProps) {
  const [tab, setTab] = useState<'relationships' | 'routines'>('relationships');

  // Relationship form state
  const [charAId, setCharAId] = useState(characters[0]?.id ?? '');
  const [charBId, setCharBId] = useState(characters[1]?.id ?? characters[0]?.id ?? '');
  const [kind, setKind] = useState<RelationshipKind>('best_friends');
  const [customLabel, setCustomLabel] = useState('');
  const [note, setNote] = useState('');
  const [relError, setRelError] = useState<string | null>(null);

  // Routine editor state
  const [selectedCharId, setSelectedCharId] = useState(characters[0]?.id ?? '');
  const [stepStart, setStepStart] = useState(10);
  const [stepEnd, setStepEnd] = useState(14);
  const [stepActivity, setStepActivity] = useState<CapabilityId>('make_tea');
  const [stepLabel, setStepLabel] = useState('Midday Tea Break');

  const selectedChar = characters.find((c) => c.id === selectedCharId) ?? characters[0];

  const handleCreateRelationship = () => {
    if (!charAId || !charBId || charAId === charBId) {
      setRelError('Pick two different characters to connect.');
      return;
    }
    setRelError(null);
    onAddRelationship({
      characterAId: charAId,
      characterBId: charBId,
      kind,
      customLabel: kind === 'custom' ? customLabel.trim() || 'Kindred Spirits' : undefined,
      note: note.trim() || undefined,
    });
    setCustomLabel('');
    setNote('');
  };

  const handleAddRoutineStep = () => {
    if (!selectedChar) return;
    const act = ROUTINE_ACTIVITIES.find((a) => a.cap === stepActivity) ?? ROUTINE_ACTIVITIES[0];
    onUpdateCharacter(selectedChar.id, (c) => {
      c.routine.steps = [
        ...c.routine.steps,
        {
          id: `step_${Date.now().toString(36)}`,
          startHour: Math.min(stepStart, stepEnd - 1),
          endHour: Math.max(stepStart + 1, stepEnd),
          label: stepLabel.trim() || act.label,
          capability: act.cap,
          preferredObjectTag: act.tag,
        },
      ].sort((a, b) => a.startHour - b.startHour);
    });
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Relationships and Routines Studio"
      className="pointer-events-auto fixed inset-0 z-40 flex items-center justify-center bg-[#261C17]/75 p-4"
    >
      <NineSlicePanel
        family="warm_illustrated"
        className="flex max-h-[86vh] w-full max-w-3xl flex-col overflow-hidden"
      >
        <div className="flex items-center justify-between border-b border-[#DFD0B8] px-6 py-4">
          <div>
            <h2 className="font-display text-2xl font-bold text-[#3B2B23]">
              Stories, Relationships & Routines
            </h2>
            <p className="text-xs text-[#705A4D]">
              Connect characters and direct optional autonomous schedules with graceful fallbacks
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Stories Studio"
            className="rounded-lg border border-[#C9B69B] bg-[#FFFBF3] p-2 text-[#3B2B23] hover:bg-[#EFE5D3]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex gap-2 border-b border-[#DFD0B8] bg-[#F7EFE1] px-6 py-2.5">
          <button
            type="button"
            onClick={() => setTab('relationships')}
            className={`flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap ${
              tab === 'relationships'
                ? 'bg-[#6B4E3D] text-[#FFFDF9]'
                : 'text-[#5A463B] hover:bg-[#E9DEC9]'
            }`}
          >
            <HeartHandshake className="h-3.5 w-3.5" />
            Relationships ({relationships.length})
          </button>
          <button
            type="button"
            onClick={() => setTab('routines')}
            className={`flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap ${
              tab === 'routines'
                ? 'bg-[#6B4E3D] text-[#FFFDF9]'
                : 'text-[#5A463B] hover:bg-[#E9DEC9]'
            }`}
          >
            <Clock className="h-3.5 w-3.5" />
            Daily Routines
          </button>
        </div>

        <div className="meadow-scroll flex-1 space-y-5 overflow-y-auto p-6">
          {tab === 'relationships' ? (
            <>
              <div className="rounded-xl border border-[#DFD0B8] bg-[#F5EDE0] p-4">
                <h3 className="mb-3 text-sm font-semibold text-[#3B2B23]">
                  Define a Character Relationship
                </h3>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  <select
                    aria-label="First character"
                    value={charAId}
                    onChange={(e) => setCharAId(e.target.value)}
                    className="rounded-lg border border-[#D4C3AA] bg-[#FFFBF3] px-3 py-2 text-xs text-[#3B2B23]"
                  >
                    {characters.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                  <select
                    aria-label="Relationship type"
                    value={kind}
                    onChange={(e) => setKind(e.target.value as RelationshipKind)}
                    className="rounded-lg border border-[#D4C3AA] bg-[#FFFBF3] px-3 py-2 text-xs text-[#3B2B23]"
                  >
                    {RELATIONSHIP_KINDS.map((k) => (
                      <option key={k.id} value={k.id}>
                        {k.label}
                      </option>
                    ))}
                  </select>
                  <select
                    aria-label="Second character"
                    value={charBId}
                    onChange={(e) => setCharBId(e.target.value)}
                    className="rounded-lg border border-[#D4C3AA] bg-[#FFFBF3] px-3 py-2 text-xs text-[#3B2B23]"
                  >
                    {characters.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="mt-3 flex flex-col gap-2 sm:flex-row">
                  {kind === 'custom' && (
                    <input
                      type="text"
                      value={customLabel}
                      onChange={(e) => setCustomLabel(e.target.value)}
                      placeholder="Custom label (e.g. Baking Buddies)"
                      className="rounded-lg border border-[#D4C3AA] bg-[#FFFBF3] px-3 py-2 text-xs text-[#3B2B23]"
                    />
                  )}
                  <input
                    type="text"
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="Optional story note..."
                    className="flex-1 rounded-lg border border-[#D4C3AA] bg-[#FFFBF3] px-3 py-2 text-xs text-[#3B2B23]"
                  />
                  <button
                    type="button"
                    onClick={handleCreateRelationship}
                    className="flex items-center justify-center gap-1.5 rounded-lg border border-[#3B2B23] bg-[#6C8B67] px-4 py-2 text-xs font-semibold text-[#FFFDF9] hover:bg-[#577453] whitespace-nowrap"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    Connect
                  </button>
                </div>
                {relError && <p className="mt-2 text-xs font-medium text-[#A8553B]">{relError}</p>}
              </div>

              <div className="space-y-2">
                {relationships.length === 0 ? (
                  <p className="py-6 text-center text-sm text-[#705A4D]">
                    No relationships yet. Connect characters above so they greet each other in rooms.
                  </p>
                ) : (
                  relationships.map((rel) => {
                    const a = characters.find((c) => c.id === rel.characterAId);
                    const b = characters.find((c) => c.id === rel.characterBId);
                    const label = rel.customLabel || rel.kind.replace('_', ' ');
                    return (
                      <div
                        key={rel.id}
                        className="flex items-center justify-between rounded-xl border border-[#DFD0B8] bg-[#FFFBF3] px-4 py-3"
                      >
                        <div>
                          <p className="text-sm font-semibold text-[#3B2B23]">
                            {a?.name ?? rel.characterAId}{' '}
                            <span className="font-normal text-[#C86D51]">· {label} ·</span>{' '}
                            {b?.name ?? rel.characterBId}
                          </p>
                          {rel.note && <p className="mt-0.5 text-xs text-[#705A4D]">{rel.note}</p>}
                        </div>
                        <button
                          type="button"
                          onClick={() => onRemoveRelationship(rel.id)}
                          aria-label={`Remove relationship between ${a?.name ?? 'A'} and ${b?.name ?? 'B'}`}
                          className="rounded-lg border border-[#DFD0B8] p-1.5 text-[#A8553B] hover:bg-[#FCE8E1]"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    );
                  })
                )}
              </div>
            </>
          ) : (
            selectedChar && (
              <>
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#DFD0B8] bg-[#F5EDE0] p-4">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold text-[#705A4D]">Character:</span>
                    {characters.map((c) => (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => setSelectedCharId(c.id)}
                        className={`rounded-lg px-3 py-1.5 text-xs font-semibold whitespace-nowrap ${
                          selectedChar.id === c.id
                            ? 'bg-[#6B4E3D] text-[#FFFDF9]'
                            : 'bg-[#FFFBF3] text-[#5A463B]'
                        }`}
                      >
                        {c.name}
                      </button>
                    ))}
                  </div>

                  <label className="flex cursor-pointer items-center gap-2 text-xs font-semibold text-[#3B2B23]">
                    <input
                      type="checkbox"
                      checked={selectedChar.routine.enabled}
                      onChange={(e) =>
                        onUpdateCharacter(selectedChar.id, (c) => {
                          c.routine.enabled = e.target.checked;
                        })
                      }
                      className="h-4 w-4 accent-[#6C8B67]"
                    />
                    Autonomous Routine Enabled
                  </label>
                </div>

                <p className="text-xs text-[#705A4D]">
                  Live Routine Status:{' '}
                  <span className="font-semibold text-[#3B2B23]">
                    {selectedChar.runtime.lastRoutineStatus}
                  </span>
                </p>

                {/* Add Routine Block */}
                <div className="grid grid-cols-1 gap-2 rounded-xl border border-[#DFD0B8] bg-[#FFFBF3] p-3 sm:grid-cols-[80px_80px_1fr_1fr_auto]">
                  <input
                    type="number"
                    min={0}
                    max={23}
                    value={stepStart}
                    onChange={(e) => setStepStart(Number(e.target.value))}
                    aria-label="Start hour"
                    className="rounded-lg border border-[#D4C3AA] px-2 py-1.5 text-xs font-mono-tabular"
                  />
                  <input
                    type="number"
                    min={1}
                    max={24}
                    value={stepEnd}
                    onChange={(e) => setStepEnd(Number(e.target.value))}
                    aria-label="End hour"
                    className="rounded-lg border border-[#D4C3AA] px-2 py-1.5 text-xs font-mono-tabular"
                  />
                  <select
                    value={stepActivity}
                    onChange={(e) => setStepActivity(e.target.value as CapabilityId)}
                    aria-label="Routine activity"
                    className="rounded-lg border border-[#D4C3AA] px-2 py-1.5 text-xs"
                  >
                    {ROUTINE_ACTIVITIES.map((a) => (
                      <option key={a.cap} value={a.cap}>
                        {a.label}
                      </option>
                    ))}
                  </select>
                  <input
                    type="text"
                    value={stepLabel}
                    onChange={(e) => setStepLabel(e.target.value)}
                    placeholder="Activity label"
                    aria-label="Routine step label"
                    className="rounded-lg border border-[#D4C3AA] px-2.5 py-1.5 text-xs"
                  />
                  <button
                    type="button"
                    onClick={handleAddRoutineStep}
                    className="rounded-lg border border-[#3B2B23] bg-[#6C8B67] px-3 py-1.5 text-xs font-semibold text-[#FFFDF9] hover:bg-[#577453] whitespace-nowrap"
                  >
                    Add Step
                  </button>
                </div>

                {/* Schedule List */}
                <div className="space-y-2">
                  {selectedChar.routine.steps.map((step) => (
                    <div
                      key={step.id}
                      className="flex items-center justify-between rounded-xl border border-[#DFD0B8] bg-[#FFFBF3] px-4 py-2.5"
                    >
                      <div>
                        <p className="text-sm font-semibold text-[#3B2B23]">
                          <span className="font-mono-tabular text-[#6B4E3D]">
                            {String(step.startHour).padStart(2, '0')}:00–
                            {String(step.endHour).padStart(2, '0')}:00
                          </span>{' '}
                          · {step.label}
                        </p>
                        <p className="text-xs text-[#705A4D]">
                          Capability: {step.capability} · Fallback: alternative activity or idle
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          onUpdateCharacter(selectedChar.id, (c) => {
                            c.routine.steps = c.routine.steps.filter((s) => s.id !== step.id);
                          })
                        }
                        aria-label={`Delete routine step ${step.label}`}
                        className="rounded-lg border border-[#DFD0B8] p-1.5 text-[#A8553B] hover:bg-[#FCE8E1]"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </>
            )
          )}
        </div>
      </NineSlicePanel>
    </div>
  );
}

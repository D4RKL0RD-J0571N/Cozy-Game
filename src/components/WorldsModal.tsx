import { Copy, Download, FolderPlus, RotateCcw, Trash2, Upload, X } from 'lucide-react';
import { useState } from 'react';
import type { WorldSaveData, WorldSummary } from '../domain/types';
import { NineSlicePanel } from './NineSlicePanel';

interface WorldsModalProps {
  currentWorld: WorldSaveData;
  worlds: WorldSummary[];
  onSwitchWorld: (worldId: string) => void;
  onCreateWorld: (name: string) => void;
  onDuplicateWorld: () => void;
  onDeleteWorld: (worldId: string) => void;
  onResetCurrentWorld: () => void;
  onExportWorldJson: () => void;
  onImportWorldJson: (jsonText: string) => string | null;
  onClose: () => void;
}

export function WorldsModal({
  currentWorld,
  worlds,
  onSwitchWorld,
  onCreateWorld,
  onDuplicateWorld,
  onDeleteWorld,
  onResetCurrentWorld,
  onExportWorldJson,
  onImportWorldJson,
  onClose,
}: WorldsModalProps) {
  const [newName, setNewName] = useState('');
  const [importText, setImportText] = useState('');
  const [feedback, setFeedback] = useState<string | null>(null);

  const handleCreate = () => {
    const trimmed = newName.trim();
    if (!trimmed) {
      setFeedback('Enter a world name first.');
      return;
    }
    onCreateWorld(trimmed);
    setNewName('');
    setFeedback(`Created "${trimmed}" in IndexedDB.`);
  };

  const handleImport = () => {
    if (!importText.trim()) {
      setFeedback('Paste a Meadowloom world JSON backup to import.');
      return;
    }
    const err = onImportWorldJson(importText);
    if (err) {
      setFeedback(err);
    } else {
      setImportText('');
      setFeedback('World imported and validated successfully.');
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Worlds and Save Manager"
      className="pointer-events-auto fixed inset-0 z-40 flex items-center justify-center bg-[#261C17]/75 p-4"
    >
      <NineSlicePanel
        family="decorative_modal"
        className="flex max-h-[86vh] w-full max-w-2xl flex-col overflow-hidden"
      >
        <div className="flex items-center justify-between border-b border-[#DFD0B8] px-6 py-4">
          <div>
            <h2 className="font-display text-2xl font-bold text-[#3B2B23]">Worlds & Save Slots</h2>
            <p className="text-xs text-[#705A4D]">
              Persisted locally in IndexedDB (Schema v{currentWorld.schemaVersion})
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Worlds Manager"
            className="rounded-lg border border-[#C9B69B] bg-[#FFFBF3] p-2 text-[#3B2B23] hover:bg-[#EFE5D3]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="meadow-scroll flex-1 space-y-5 overflow-y-auto p-6">
          {/* Create New World */}
          <div className="flex flex-wrap gap-2">
            <input
              type="text"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              placeholder="New world name (e.g. Maple Street Bakery)..."
              aria-label="New world name"
              className="flex-1 rounded-lg border border-[#D4C3AA] bg-[#FFFBF3] px-3 py-2 text-sm text-[#3B2B23]"
            />
            <button
              type="button"
              onClick={handleCreate}
              className="flex items-center gap-1.5 rounded-lg border border-[#3B2B23] bg-[#6C8B67] px-4 py-2 text-xs font-semibold text-[#FFFDF9] hover:bg-[#577453] whitespace-nowrap"
            >
              <FolderPlus className="h-4 w-4" />
              Create World
            </button>
          </div>

          {/* Saved Worlds List */}
          <div className="space-y-2">
            {worlds.map((w) => {
              const isCurrent = w.id === currentWorld.id;
              return (
                <div
                  key={w.id}
                  className={`flex flex-wrap items-center justify-between gap-2 rounded-xl border px-4 py-3 ${
                    isCurrent
                      ? 'border-[#3B2B23] bg-[#EFE5D3]'
                      : 'border-[#DFD0B8] bg-[#FFFBF3]'
                  }`}
                >
                  <div>
                    <p className="text-sm font-semibold text-[#3B2B23]">
                      {w.name} {isCurrent ? '· Active' : ''}
                    </p>
                    <p className="text-xs text-[#705A4D]">
                      {w.roomCount} rooms · {w.characterCount} characters · {w.objectCount} objects
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5">
                    {!isCurrent && (
                      <button
                        type="button"
                        onClick={() => onSwitchWorld(w.id)}
                        className="rounded-lg border border-[#3B2B23] bg-[#C86D51] px-3 py-1.5 text-xs font-semibold text-[#FFFDF9] hover:bg-[#B25A40] whitespace-nowrap"
                      >
                        Load
                      </button>
                    )}
                    {isCurrent && (
                      <>
                        <button
                          type="button"
                          onClick={onDuplicateWorld}
                          className="flex items-center gap-1 rounded-lg border border-[#C9B69B] bg-[#FFFBF3] px-2.5 py-1.5 text-xs font-semibold text-[#3B2B23] hover:bg-[#F3E9D6] whitespace-nowrap"
                        >
                          <Copy className="h-3.5 w-3.5" />
                          Duplicate
                        </button>
                        <button
                          type="button"
                          onClick={onResetCurrentWorld}
                          className="flex items-center gap-1 rounded-lg border border-[#C9B69B] bg-[#FFFBF3] px-2.5 py-1.5 text-xs font-semibold text-[#3B2B23] hover:bg-[#F3E9D6] whitespace-nowrap"
                        >
                          <RotateCcw className="h-3.5 w-3.5" />
                          Reset
                        </button>
                      </>
                    )}
                    {worlds.length > 1 && (
                      <button
                        type="button"
                        onClick={() => onDeleteWorld(w.id)}
                        aria-label={`Delete world ${w.name}`}
                        className="rounded-lg border border-[#C86D51] bg-[#FFF8F5] p-1.5 text-[#A8553B] hover:bg-[#FCE8E1]"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Export & Import */}
          <div className="rounded-xl border border-[#DFD0B8] bg-[#F5EDE0] p-4">
            <div className="mb-2 flex items-center justify-between">
              <h3 className="text-sm font-semibold text-[#3B2B23]">Backup & Transfer</h3>
              <button
                type="button"
                onClick={onExportWorldJson}
                className="flex items-center gap-1.5 rounded-lg border border-[#3B2B23] bg-[#6B4E3D] px-3 py-1.5 text-xs font-semibold text-[#FFFDF9] hover:bg-[#533B2E] whitespace-nowrap"
              >
                <Download className="h-3.5 w-3.5" />
                Download JSON Backup
              </button>
            </div>

            <textarea
              rows={3}
              value={importText}
              onChange={(e) => setImportText(e.target.value)}
              placeholder="Paste exported World JSON here to import..."
              aria-label="Import World JSON"
              className="w-full rounded-lg border border-[#D4C3AA] bg-[#FFFBF3] p-2.5 font-mono text-xs text-[#3B2B23]"
            />
            <div className="mt-2 flex items-center justify-between gap-2">
              <span className="text-xs text-[#705A4D]">{feedback ?? 'Schema validated on import.'}</span>
              <button
                type="button"
                onClick={handleImport}
                className="flex items-center gap-1.5 rounded-lg border border-[#C9B69B] bg-[#FFFBF3] px-3 py-1.5 text-xs font-semibold text-[#3B2B23] hover:bg-[#EFE5D3] whitespace-nowrap"
              >
                <Upload className="h-3.5 w-3.5" />
                Import World
              </button>
            </div>
          </div>
        </div>
      </NineSlicePanel>
    </div>
  );
}

import { FolderKanban, Play, Wrench } from 'lucide-react';
import { NineSlicePanel } from './NineSlicePanel';

interface TitleScreenOverlayProps {
  worldName: string;
  onStart: () => void;
  onOpenWorlds: () => void;
  onOpenWorkbench: () => void;
}

export function TitleScreenOverlay({
  worldName,
  onStart,
  onOpenWorlds,
  onOpenWorkbench,
}: TitleScreenOverlayProps) {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-30 flex flex-col justify-between p-6 md:p-9"
      style={{
        background:
          'linear-gradient(120deg, rgba(38, 28, 23, 0.56) 0%, rgba(38, 28, 23, 0.24) 38%, rgba(38, 28, 23, 0.06) 100%)',
      }}
    >
      {/* Upper-left calm wall-space title lockup (keeps Clara & living room completely unobstructed) */}
      <div className="pointer-events-auto mt-1 max-w-[372px]">
        <NineSlicePanel family="decorative_modal" className="p-6">
          {/* Bespoke inline SVG Meadowloom emblem */}
          <div className="mb-4 flex items-center gap-3">
            <svg
              width="52"
              height="52"
              viewBox="0 0 56 56"
              fill="none"
              aria-hidden="true"
              className="shrink-0"
            >
              <rect
                x="3"
                y="3"
                width="50"
                height="50"
                rx="14"
                fill="#6C8B67"
                stroke="#3B2B23"
                strokeWidth="2.6"
              />
              {/* Little sunlit cottage arch + woven leaf motif */}
              <path
                d="M14 34V24.5L28 14L42 24.5V34C42 38.5 38.5 42 34 42H22C17.5 42 14 38.5 14 34Z"
                fill="#FAF6EE"
                stroke="#3B2B23"
                strokeWidth="2.4"
                strokeLinejoin="round"
              />
              <path
                d="M23 42V31C23 28.2 25.2 26 28 26C30.8 26 33 28.2 33 31V42"
                fill="#C86D51"
                stroke="#3B2B23"
                strokeWidth="2.2"
              />
              <circle cx="28" cy="20.5" r="2.6" fill="#D99B43" stroke="#3B2B23" strokeWidth="1.6" />
            </svg>
            <div>
              <h1 className="font-display text-4xl font-bold tracking-tight text-[#3B2B23]">
                Meadowloom
              </h1>
              <p className="mt-0.5 text-sm text-[#705A4D]">
                {worldName} · Cozy 2D Life Sandbox
              </p>
            </div>
          </div>

          <p className="mb-6 text-sm leading-relaxed text-[#5A463B]">
            Design layered characters, decorate sunlit cutaway rooms, weave relationships, and
            direct daily stories at your own pace.
          </p>

          <div className="flex flex-col gap-2.5">
            <button
              type="button"
              data-start="true"
              onClick={onStart}
              className="flex w-full items-center justify-center gap-2.5 rounded-xl border-2 border-[#3B2B23] bg-[#C86D51] px-5 py-3 text-base font-semibold text-[#FFFDF9] shadow-[0_3px_0_#3B2B23] transition-transform hover:-translate-y-0.5 hover:bg-[#B85E43] active:translate-y-0 whitespace-nowrap"
            >
              <Play className="h-4 w-4 fill-current" />
              Enter Room
            </button>

            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={onOpenWorlds}
                className="flex items-center justify-center gap-2 rounded-xl border-2 border-[#5E4335] bg-[#F2E8D5] px-4 py-2.5 text-sm font-semibold text-[#3B2B23] transition-colors hover:bg-[#E8DAC1] whitespace-nowrap"
              >
                <FolderKanban className="h-4 w-4" />
                Worlds & Saves
              </button>
              <button
                type="button"
                onClick={onOpenWorkbench}
                className="flex items-center justify-center gap-2 rounded-xl border-2 border-[#5E4335] bg-[#EDE2CC] px-4 py-2.5 text-sm font-semibold text-[#3B2B23] transition-colors hover:bg-[#E1D2B6] whitespace-nowrap"
              >
                <Wrench className="h-4 w-4" />
                Workbench
              </button>
            </div>
          </div>
        </NineSlicePanel>
      </div>

      {/* Single flat, borderless bottom control hint line */}
      <div className="pointer-events-none flex justify-center">
        <p className="text-xs font-medium tracking-wide text-[#FAF6EE]/90 drop-shadow-[0_1px_2px_rgba(0,0,0,0.65)]">
          Click Floor to Walk · Click Objects to Interact · Drag in Decorate Mode · Enter to Start
        </p>
      </div>
    </div>
  );
}

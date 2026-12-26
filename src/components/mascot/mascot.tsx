'use client';

import { X } from 'lucide-react';
import { useEffect, useRef, type RefObject } from 'react';
import { Button } from '@/components/ui/button';
import { useMediaQuery } from '@/hooks/use-media-query';
import { cn } from '@/lib/utils';
import { useTerminalStore } from '@/stores/terminal.store';
import { FRAMES } from './constants/frames.constant';
import type { MascotState } from './constants/states.constant';
import { PixelSprite } from './pixel-sprite';
import { useActiveState } from './hooks/use-active-state';
import { useFrames } from './hooks/use-frames';
import { useOverActions } from './hooks/use-over-actions';
import { useTip } from './hooks/use-tip';

/** Same breakpoint as the `max-md:` variant. */
const MOBILE_QUERY = 'not all and (min-width: 48rem)';

/** Pixel art penguin. Its colors are the `--mascot-*` tokens in `globals.css`. */
export default function Mascot() {
  const sentinelRef = useRef<HTMLDivElement>(null);
  const state = useActiveState(sentinelRef);
  const overActions = useOverActions();
  const terminalOpen = useTerminalStore((store) => store.open);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    const closed = wasOpenRef.current && !terminalOpen;
    wasOpenRef.current = terminalOpen;
    if (closed && document.activeElement === document.body) {
      buttonRef.current?.focus({ preventScroll: true });
    }
  }, [terminalOpen]);

  return (
    <>
      <div ref={sentinelRef} className="-mt-px h-px" aria-hidden="true" />
      {terminalOpen ? null : (
        <Penguin
          state={state}
          overActions={overActions}
          buttonRef={buttonRef}
        />
      )}
    </>
  );
}

type PenguinProps = {
  state: MascotState;
  overActions: boolean;
  buttonRef: RefObject<HTMLButtonElement | null>;
};

function Penguin({ state, overActions, buttonRef }: PenguinProps) {
  const frame = useFrames(state);
  const hidden = useMediaQuery(MOBILE_QUERY) && overActions;
  const { tip, close } = useTip(state, hidden);
  const setTerminalOpen = useTerminalStore((store) => store.setOpen);

  return (
    <div
      className={cn(
        'pointer-events-none fixed right-[max(16px,env(safe-area-inset-right,0px))] bottom-[calc(84px+env(safe-area-inset-bottom,0px))] z-(--z-floating) md:bottom-[max(16px,env(safe-area-inset-bottom,0px))]',
        overActions && 'max-md:hidden'
      )}
      data-state={state}
      data-frame={frame}
    >
      <div role="status">
        {tip ? (
          <div className="pointer-events-auto absolute right-0 bottom-full mb-2 flex w-max max-w-[calc(100vw-32px)] animate-entrance items-center rounded-lg border bg-surface-elevated pl-4 text-sm shadow-lg">
            <span>{tip}</span>
            <Button
              variant="ghost"
              size="icon"
              aria-label="Cerrar"
              onClick={close}
            >
              <X aria-hidden="true" size={18} />
            </Button>
          </div>
        ) : null}
      </div>
      <button
        ref={buttonRef}
        type="button"
        className="pointer-events-auto block size-12 cursor-pointer md:size-18"
        aria-label="Abrir terminal"
        onClick={() => setTerminalOpen(true)}
      >
        <PixelSprite frame={FRAMES[frame]} />
      </button>
    </div>
  );
}

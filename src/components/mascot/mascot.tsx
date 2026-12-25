'use client';

import { useEffect, useRef, type RefObject } from 'react';
import { useTerminalStore } from '@/stores/terminal.store';
import { FRAMES } from './constants/frames.constant';
import type { MascotState } from './constants/states.constant';
import { PixelSprite } from './pixel-sprite';
import { useActiveState } from './hooks/use-active-state';
import { useFrames } from './hooks/use-frames';
import { useTip } from './hooks/use-tip';

/** Pixel art penguin. Its styles live in `src/app/globals.css` (`.mascot-*`). */
export default function Mascot() {
  const sentinelRef = useRef<HTMLDivElement>(null);
  const state = useActiveState(sentinelRef);
  const terminalOpen = useTerminalStore((store) => store.open);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    const closed = wasOpenRef.current && !terminalOpen;
    wasOpenRef.current = terminalOpen;
    // The terminal took the focus with it, unless the visitor moved it before.
    if (closed && document.activeElement === document.body) {
      buttonRef.current?.focus({ preventScroll: true });
    }
  }, [terminalOpen]);

  return (
    <>
      <div ref={sentinelRef} className="mascot-sentinel" aria-hidden="true" />
      {terminalOpen ? null : <Penguin state={state} buttonRef={buttonRef} />}
    </>
  );
}

type PenguinProps = {
  state: MascotState;
  buttonRef: RefObject<HTMLButtonElement | null>;
};

function Penguin({ state, buttonRef }: PenguinProps) {
  const frame = useFrames(state);
  const { tip, close } = useTip(state);
  const setTerminalOpen = useTerminalStore((store) => store.setOpen);

  return (
    <div className="mascot-root" data-state={state} data-frame={frame}>
      <div role="status">
        {tip ? (
          <div className="mascot-tip">
            <span>{tip}</span>
            <button type="button" aria-label="Cerrar" onClick={close}>
              <span aria-hidden="true">×</span>
            </button>
          </div>
        ) : null}
      </div>
      <button
        ref={buttonRef}
        type="button"
        className="mascot-sprite"
        aria-label="Abrir terminal"
        onClick={() => setTerminalOpen(true)}
      >
        <PixelSprite frame={FRAMES[frame]} />
      </button>
    </div>
  );
}

import { useCallback, useEffect, useRef, useState } from 'react';
import { useTerminalStore } from '@/stores/terminal.store';
import { TEXTS } from '../constants/terminal.constant';
import { addEntry, type Entry, type EntryKind } from '../utils/entries';
import {
  createPythonSession,
  type PythonSession,
  type PythonStatus,
  type SessionEvent,
} from '../utils/python-session';

const createWorker = () =>
  new Worker(new URL('../python.worker.ts', import.meta.url), {
    type: 'module',
  });

/** Python for as long as the component is mounted, and the log of what it did. */
export function usePython() {
  const sessionRef = useRef<PythonSession>(null);
  const [status, setStatus] = useState<PythonStatus>('loading');
  const [entries, setEntries] = useState<Entry[]>([]);

  const log = useCallback((kind: EntryKind, text: string) => {
    setEntries((current) => addEntry(current, kind, text));
  }, []);

  useEffect(() => {
    const handleEvent = (event: SessionEvent) => {
      if (event.type === 'status') setStatus(event.status);
      if (event.type === 'output') log('output', event.text);
      if (event.type === 'interrupted') log('notice', TEXTS[event.reason]);
      if (event.type !== 'done') return;
      if (event.truncated) log('notice', TEXTS.truncated);
      if (event.error) log('error', event.error);
      if (event.exited) useTerminalStore.getState().setOpen(false);
    };
    const session = createPythonSession(createWorker, handleEvent);
    sessionRef.current = session;
    return session.dispose;
  }, [log]);

  const run = useCallback(
    (source: string) => {
      log('input', source);
      sessionRef.current?.run(source);
    },
    [log]
  );
  const stop = useCallback(() => sessionRef.current?.stop(), []);
  const retry = useCallback(() => sessionRef.current?.retry(), []);

  return { status, entries, run, stop, retry };
}

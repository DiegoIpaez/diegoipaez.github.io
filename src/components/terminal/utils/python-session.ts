import { RUN_TIMEOUT_MS } from '../constants/terminal.constant';
import type { RunResult } from './interpreter';

export type PythonStatus = 'loading' | 'ready' | 'running' | 'failed';

type OutputEvent = { type: 'output'; text: string };
type DoneEvent = { type: 'done'; truncated: boolean } & RunResult;

/** What the worker sends. It receives the source to run, as a string. */
export type WorkerMessage =
  { type: 'ready' } | { type: 'failed' } | OutputEvent | DoneEvent;

export type SessionEvent =
  | { type: 'status'; status: PythonStatus }
  | { type: 'interrupted'; reason: 'stopped' | 'timeout' }
  | OutputEvent
  | DoneEvent;

export type PythonSession = {
  run: (source: string) => void;
  stop: () => void;
  retry: () => void;
  dispose: () => void;
};

/**
 * Owns the worker, which starts loading right away. Python blocks its thread,
 * so the only way to interrupt it is replacing the worker.
 */
export function createPythonSession(
  createWorker: () => Worker,
  onEvent: (event: SessionEvent) => void
): PythonSession {
  let worker: Worker | null = null;
  let status: PythonStatus = 'loading';
  let timer: ReturnType<typeof setTimeout> | undefined;

  const setStatus = (next: PythonStatus) => {
    status = next;
    onEvent({ type: 'status', status });
  };
  const dispose = () => {
    clearTimeout(timer);
    worker?.terminate();
    worker = null;
  };
  const fail = () => {
    dispose();
    setStatus('failed');
  };
  const start = () => {
    const current = createWorker();
    worker = current;
    current.onerror = () => {
      if (worker === current) fail();
    };
    current.onmessage = ({ data }: MessageEvent<WorkerMessage>) => {
      if (worker !== current) return;
      if (data.type === 'failed') return fail();
      if (data.type === 'ready') return setStatus('ready');
      onEvent(data);
      if (data.type !== 'done') return;
      clearTimeout(timer);
      setStatus('ready');
    };
  };
  const restart = () => {
    dispose();
    setStatus('loading');
    start();
  };
  const interrupt = (reason: 'stopped' | 'timeout') => {
    onEvent({ type: 'interrupted', reason });
    restart();
  };

  start();

  return {
    run: (source) => {
      if (status !== 'ready') return;
      setStatus('running');
      timer = setTimeout(interrupt, RUN_TIMEOUT_MS, 'timeout');
      worker?.postMessage(source);
    },
    stop: () => {
      if (status === 'running') interrupt('stopped');
    },
    retry: () => {
      if (status === 'failed') restart();
    },
    dispose,
  };
}

import { MAX_OUTPUT_CHARS, RUNTIME_PATH } from './constants/terminal.constant';
import { createInterpreter } from './utils/interpreter';
import { createOutputBuffer } from './utils/output-buffer';
import type { WorkerMessage } from './utils/python-session';

const send = (message: WorkerMessage) => self.postMessage(message);

async function start() {
  const base = `${self.location.origin}${RUNTIME_PATH}`;
  const { loadMicroPython } = await import(
    /* turbopackIgnore: true */ `${base}/micropython.mjs`
  );
  const python = await createInterpreter(
    loadMicroPython,
    `${base}/micropython.wasm`
  );

  self.onmessage = ({ data }: MessageEvent<string>) => {
    const output = createOutputBuffer(MAX_OUTPUT_CHARS, (text) =>
      send({ type: 'output', text })
    );
    const result = python.run(data, output.write);
    send({ type: 'done', ...result, ...output.end() });
  };
  send({ type: 'ready' });
}

start().catch(() => send({ type: 'failed' }));

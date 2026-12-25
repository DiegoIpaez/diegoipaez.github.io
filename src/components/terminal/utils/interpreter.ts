import { HEAP_BYTES } from '../constants/terminal.constant';
import { cleanTraceback } from './clean-traceback';

type MicroPython = {
  globals: { set: (name: string, value: unknown) => void };
  runPython: (code: string) => unknown;
};

export type LoadMicroPython = (options: {
  url: string;
  heapsize: number;
  linebuffer: boolean;
  stdout: (data: Uint8Array) => void;
}) => Promise<MicroPython>;

export type RunResult = { error: string | null; exited: boolean };

export type Interpreter = {
  run: (source: string, onOutput: (data: Uint8Array) => void) => RunResult;
};

/** `single` echoes the value of an expression, but takes only one statement. */
const BOOTSTRAP = `
import builtins

_names = {'__name__': '__main__'}

def _input(*args):
    raise OSError('input() no está disponible en esta terminal')

def _exit(*args):
    raise SystemExit

builtins.input = _input
builtins.exit = _exit
builtins.quit = _exit

def _run(source):
    try:
        code = compile(source, '<terminal>', 'single')
    except SyntaxError:
        code = compile(source, '<terminal>', 'exec')
    exec(code, _names)
`;

export async function createInterpreter(
  loadMicroPython: LoadMicroPython,
  wasmUrl: string
): Promise<Interpreter> {
  let write: (data: Uint8Array) => void = () => {};
  const python = await loadMicroPython({
    url: wasmUrl,
    heapsize: HEAP_BYTES,
    linebuffer: false,
    stdout: (data) => write(data),
  });
  python.runPython(BOOTSTRAP);

  return {
    run: (source, onOutput) => {
      write = onOutput;
      python.globals.set('_source', `${source.trimEnd()}\n`);
      try {
        python.runPython('_run(_source)');
        return { error: null, exited: false };
      } catch (error) {
        const { type, message } = error as { type?: string; message: string };
        if (type === 'SystemExit') return { error: null, exited: true };
        return { error: cleanTraceback(message), exited: false };
      }
    },
  };
}

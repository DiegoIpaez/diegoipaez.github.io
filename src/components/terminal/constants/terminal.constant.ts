export const RUNTIME_PATH = '/assets/wasm/micropython-1.29.0-6';

export const HEAP_BYTES = 4 * 1024 * 1024;
export const RUN_TIMEOUT_MS = 10_000;
export const MAX_OUTPUT_CHARS = 20_000;
export const MAX_ENTRIES = 200;
export const MAX_HISTORY = 100;

export const TEXTS = {
  welcome: 'MicroPython en tu navegador. exit() para salir.',
  loading: 'Cargando Python…',
  failed: 'No se pudo cargar Python.',
  truncated: '… salida recortada',
  stopped:
    'Ejecución detenida. Python se reinició: se perdieron las variables.',
  timeout: `Más de ${RUN_TIMEOUT_MS / 1000} s ejecutando. Python se reinició: se perdieron las variables.`,
} as const;

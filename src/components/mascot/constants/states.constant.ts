import type { FrameName } from './frames.constant';

export type MascotState =
  'idle' | 'greeting' | 'reading' | 'watching' | 'farewell';

export const FRAME_MS = 260;

/** State for each section `id`. Any other section leaves the mascot idle. */
export const SECTION_STATES: Record<string, MascotState> = {
  inicio: 'greeting',
  experiencia: 'reading',
  proyectos: 'watching',
  contacto: 'farewell',
};

/** Played once per state. The last frame stays, and is the reduced motion one. */
export const SEQUENCES: Record<MascotState, readonly FrameName[]> = {
  idle: ['idle-eyes-open', 'idle-eyes-closed', 'idle-eyes-open'],
  greeting: [
    'greeting-flipper-up',
    'greeting-flipper-out',
    'greeting-flipper-up',
    'greeting-flipper-out',
    'greeting-flipper-up',
  ],
  reading: [
    'idle-eyes-open',
    'reading-eyes-left',
    'reading-eyes-center',
    'reading-eyes-right',
    'reading-eyes-left',
    'reading-eyes-center',
  ],
  watching: [
    'idle-eyes-open',
    'watching-eyes-left',
    'watching-eyes-left',
    'idle-eyes-open',
    'watching-eyes-left',
  ],
  farewell: [
    'farewell-flipper-up',
    'farewell-flipper-out',
    'farewell-flipper-up',
    'farewell-flipper-out',
    'farewell-flipper-up',
  ],
};

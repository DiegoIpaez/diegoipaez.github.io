import { toPaths } from './utils/to-paths';

const FILLS: Record<string, string> = {
  o: 'var(--mascot-outline)',
  l: 'var(--mascot-outline)',
  b: 'var(--mascot-body)',
  w: 'var(--mascot-belly)',
  n: 'var(--mascot-beak)',
  e: 'var(--mascot-eye)',
  g: 'var(--mascot-glint)',
  a: 'var(--mascot-gear)',
};

export function PixelSprite({ frame }: { frame: readonly string[] }) {
  return (
    <svg
      viewBox="0 0 24 24"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className="size-full"
    >
      {Object.entries(toPaths(frame)).map(([letter, path]) => (
        <path key={letter} d={path} fill={FILLS[letter]} />
      ))}
    </svg>
  );
}

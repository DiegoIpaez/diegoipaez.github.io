'use client';

import { useRef } from 'react';
import useFluidCursor from '@/hooks/use-fluid-cursor';

export default function FluidCursor() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useFluidCursor(canvasRef);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-(--z-cursor)"
    >
      <canvas ref={canvasRef} id="fluid" className="h-full w-full" />
    </div>
  );
}

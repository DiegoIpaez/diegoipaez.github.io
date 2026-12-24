'use client';

import { cn } from '@/lib/utils';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import React, { useEffect, useRef, useState } from 'react';

type BeamOptions = {
  initialX?: number;
  translateX?: number;
  initialY?: number | string;
  translateY?: number | string;
  rotate?: number;
  className?: string;
  duration?: number;
  delay?: number;
  repeatDelay?: number;
};

type Props = {
  children: React.ReactNode;
  className?: string;
};

export function BackgroundBeamsWithCollision({ children, className }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const parentRef = useRef<HTMLDivElement>(null);

  const beams: BeamOptions[] = [
    { initialX: 10, translateX: 10, duration: 7, repeatDelay: 3, delay: 2 },
    {
      initialX: 100,
      translateX: 100,
      duration: 7,
      repeatDelay: 7,
      className: 'h-6',
    },
    { initialX: 400, translateX: 400, duration: 5, repeatDelay: 14, delay: 4 },
    { initialX: 600, translateX: 600, duration: 3, repeatDelay: 3, delay: 4 },
    {
      initialX: 800,
      translateX: 800,
      duration: 11,
      repeatDelay: 2,
      className: 'h-20',
    },
    {
      initialX: 1000,
      translateX: 1000,
      duration: 4,
      repeatDelay: 2,
      className: 'h-12',
    },
    {
      initialX: 1200,
      translateX: 1200,
      duration: 6,
      repeatDelay: 4,
      delay: 2,
      className: 'h-6',
    },
  ];

  return (
    <div
      ref={parentRef}
      className={cn('relative w-full overflow-hidden', className)}
    >
      {beams.map((beam) => (
        <CollisionMechanism
          key={`${beam.initialX}-beam`}
          beamOptions={beam}
          containerRef={containerRef}
          parentRef={parentRef}
        />
      ))}
      {children}
      <div
        ref={containerRef}
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-neutral-400/35 dark:bg-neutral-600/45"
        style={{
          boxShadow:
            '0 0 24px rgba(34, 42, 53, 0.06), 0 1px 1px rgba(0, 0, 0, 0.05), 0 0 0 1px rgba(34, 42, 53, 0.04), 0 0 4px rgba(34, 42, 53, 0.08), 0 16px 68px rgba(47, 48, 55, 0.05), 0 1px 0 rgba(255, 255, 255, 0.1) inset',
        }}
      />
    </div>
  );
}

function CollisionMechanism({
  containerRef,
  parentRef,
  beamOptions = {},
}: {
  containerRef: React.RefObject<HTMLDivElement | null>;
  parentRef: React.RefObject<HTMLDivElement | null>;
  beamOptions?: BeamOptions;
}) {
  const beamRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const [collision, setCollision] = useState<{
    detected: boolean;
    coordinates: { x: number; y: number } | null;
  }>({ detected: false, coordinates: null });
  const [beamKey, setBeamKey] = useState(0);
  const [cycleCollisionDetected, setCycleCollisionDetected] = useState(false);

  useEffect(() => {
    if (reduceMotion || cycleCollisionDetected) return;

    const checkCollision = () => {
      if (!beamRef.current || !containerRef.current || !parentRef.current) {
        return;
      }

      const beamRect = beamRef.current.getBoundingClientRect();
      const containerRect = containerRef.current.getBoundingClientRect();
      const parentRect = parentRef.current.getBoundingClientRect();

      if (beamRect.bottom >= containerRect.top) {
        setCollision({
          detected: true,
          coordinates: {
            x: beamRect.left - parentRect.left + beamRect.width / 2,
            y: beamRect.bottom - parentRect.top,
          },
        });
        setCycleCollisionDetected(true);
      }
    };

    const animationInterval = window.setInterval(checkCollision, 50);
    return () => window.clearInterval(animationInterval);
  }, [containerRef, cycleCollisionDetected, parentRef, reduceMotion]);

  useEffect(() => {
    if (!collision.detected) return;

    const collisionTimeout = window.setTimeout(() => {
      setCollision({ detected: false, coordinates: null });
      setCycleCollisionDetected(false);
      setBeamKey((previousKey) => previousKey + 1);
    }, 2000);

    return () => window.clearTimeout(collisionTimeout);
  }, [collision.detected]);

  const initialX = beamOptions.initialX ?? 0;
  const translateX = beamOptions.translateX ?? 0;
  const initialY = beamOptions.initialY ?? '-200px';
  const translateY = beamOptions.translateY ?? '1800px';

  return (
    <>
      <motion.div
        key={beamKey}
        ref={beamRef}
        animate="animate"
        initial={{
          translateY: initialY,
          translateX: initialX,
          rotate: beamOptions.rotate ?? 0,
        }}
        variants={{
          animate: {
            translateY,
            translateX,
            rotate: beamOptions.rotate ?? 0,
          },
        }}
        transition={{
          duration: beamOptions.duration ?? 8,
          repeat: Infinity,
          repeatType: 'loop',
          ease: 'linear',
          delay: beamOptions.delay ?? 0,
          repeatDelay: beamOptions.repeatDelay ?? 0,
        }}
        className={cn(
          'pointer-events-none absolute left-0 top-20 m-auto h-14 w-px rounded-full bg-gradient-to-t from-indigo-500 via-purple-500 to-transparent motion-reduce:hidden',
          beamOptions.className
        )}
      />
      <AnimatePresence>
        {collision.detected && collision.coordinates ? (
          <Explosion
            key={`${collision.coordinates.x}-${collision.coordinates.y}`}
            className="pointer-events-none"
            style={{
              left: `${collision.coordinates.x}px`,
              top: `${collision.coordinates.y}px`,
              transform: 'translate(-50%, -50%)',
            }}
          />
        ) : null}
      </AnimatePresence>
    </>
  );
}

function Explosion({ ...props }: React.HTMLProps<HTMLDivElement>) {
  const spans = Array.from({ length: 20 }, (_, index) => ({
    id: index,
    directionX: ((index * 37) % 80) - 40,
    directionY: -(((index * 17) % 50) + 10),
    duration: ((index * 53) % 150) / 100 + 0.5,
  }));

  return (
    <div {...props} className={cn('absolute z-50 h-2 w-2', props.className)}>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 1.5, ease: 'easeOut' }}
        className="absolute -inset-x-10 top-0 m-auto h-2 w-10 rounded-full bg-gradient-to-r from-transparent via-indigo-500 to-transparent blur-sm"
      />
      {spans.map((span) => (
        <motion.span
          key={span.id}
          initial={{ x: 0, y: 0, opacity: 1 }}
          animate={{
            x: span.directionX,
            y: span.directionY,
            opacity: 0,
          }}
          transition={{ duration: span.duration, ease: 'easeOut' }}
          className="absolute h-1 w-1 rounded-full bg-gradient-to-b from-indigo-500 to-purple-500"
        />
      ))}
    </div>
  );
}

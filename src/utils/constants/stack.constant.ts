export type StackGroup = {
  label: string;
  items: string[];
};

export const STACK: StackGroup[] = [
  {
    label: 'Principal',
    items: [
      'Next.js',
      'Nest.js',
      'TypeScript',
      'PostgreSQL',
      'MongoDB',
      'Redis',
    ],
  },
  {
    label: 'También trabajé con',
    items: [
      'React',
      'Express',
      'Laravel (PHP)',
      'Ionic',
      'Angular',
      'Expo',
      'Prisma',
      'Python/FastAPI',
    ],
  },
  {
    label: 'Entrega',
    items: ['GitHub Actions', 'Jenkins'],
  },
];

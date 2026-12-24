export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? 'https://diegoipaez.github.io';

export const REPO_URL = 'https://github.com/DiegoIpaez/diegoipaez.github.io';

export const PROFILE = {
  name: 'Diego Iván Páez',
  displayName: 'Diego Páez',
  firstName: 'Diego Iván',
  lastName: 'Páez',
  role: 'Full Stack Developer & Tech Lead',
  roleEs: 'Desarrollador Full Stack y Tech Lead',
  location: 'Tucumán, Argentina',
  city: 'San Miguel de Tucumán',
  region: 'Tucumán',
  country: 'AR',
  company: 'Rolling Code Studio',
  education: 'ISET',
  email: 'diegoipaez2000@gmail.com',
  linkedin: 'https://www.linkedin.com/in/diego-ivan-paez-baa513219',
  github: 'https://github.com/DiegoIpaez',
  siteUrl: SITE_URL,
  alternateNames: [
    'Diego Paez',
    'Diego Ivan Paez',
    'Diego Páez',
    'Diego Ipaez',
    'Diego Iván Páez',
  ],
} as const;

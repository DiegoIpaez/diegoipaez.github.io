'use client';

import { useState } from 'react';
import Hero from './_components/hero';
import Experience from './_components/experience';
import Capabilities from './_components/capabilities';
import Proyects from './_components/proyects';
import Approach from './_components/approach';
import Contact from './_components/contact';
import RevealObserver from '@/components/observers/reveal-observer';
import EngagementObserver from '@/components/observers/engagement-observer';
import type { CapabilityKey } from '@/utils/constants/capabilities.constant';

export default function Portfolio() {
  const [selectedCapability, setSelectedCapability] =
    useState<CapabilityKey>('architecture');

  return (
    <>
      <RevealObserver />
      <EngagementObserver />
      <main className="container-page">
        <Hero onSelectCapability={setSelectedCapability} />
        <Experience />
        <Capabilities
          selected={selectedCapability}
          onSelect={setSelectedCapability}
        />
        <Proyects />
        <Approach />
        <Contact />
      </main>
    </>
  );
}

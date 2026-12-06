"use client";

import { useState } from "react";
import Hero from "../../components/hero";
import Experience from "../../components/experience";
import Capabilities from "../../components/capabilities";
import Proyects from "../../components/proyects";
import Approach from "../../components/approach";
import Contact from "../../components/contact";
import RevealObserver from "../../components/reveal-observer";
import type { CapabilityKey } from "../../utils/constants/capabilities.constant";

export default function Portfolio() {
  const [selectedCapability, setSelectedCapability] =
    useState<CapabilityKey>("architecture");

  return (
    <>
      <RevealObserver />
      <main>
        <div className="shell">
          <Hero onSelectCapability={setSelectedCapability} />
        </div>
        <div className="shell">
          <Experience />
          <Capabilities
            selected={selectedCapability}
            onSelect={setSelectedCapability}
          />
          <Proyects />
          <Approach />
          <Contact />
        </div>
      </main>
    </>
  );
}

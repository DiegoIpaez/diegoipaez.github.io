import { ChevronRight } from 'lucide-react';
import { BadgeList } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { Eyebrow } from '@/components/ui/eyebrow';
import { Section, SectionHeader } from '@/components/ui/section';
import { track } from '@/lib/analytics';
import TRACK_EVENTS from '@/utils/constants/track.constant';
import {
  CAPABILITIES,
  CAPABILITY_ORDER,
  type CapabilityKey,
} from '@/utils/constants/capabilities.constant';
import { STACK } from '@/utils/constants/stack.constant';

type Props = {
  selected: CapabilityKey;
  onSelect: (key: CapabilityKey) => void;
};

export default function Capabilities({ selected, onSelect }: Props) {
  const item = CAPABILITIES[selected];
  const index = CAPABILITY_ORDER.indexOf(selected) + 1;

  return (
    <Section id="capacidades">
      <SectionHeader
        label="02 / CAPACIDADES"
        title={
          <>
            Áreas distintas.
            <br />
          </>
        }
        highlight="Una visión integral."
        description="Las tecnologías son herramientas. Lo importante es entender cómo se relacionan y cuándo tiene sentido utilizar cada una."
      />
      <div className="grid gap-8 lg:grid-cols-[2fr_3fr] lg:items-start lg:gap-12">
        <div
          className="reveal border-t"
          role="group"
          aria-label="Áreas de conocimiento"
        >
          {CAPABILITY_ORDER.map((key, index) => (
            <button
              key={key}
              className="group flex w-full cursor-pointer items-center gap-4 border-b px-3 py-4 text-left transition-colors duration-(--duration-base) hover:bg-surface-hover aria-pressed:text-primary-text"
              data-capability={key}
              aria-pressed={selected === key}
              onClick={() => {
                onSelect(key);
                track(TRACK_EVENTS.CAPABILITY_SELECT, {
                  capability: key,
                  cta_location: 'capabilities',
                });
              }}
              type="button"
            >
              <Eyebrow>{String(index + 1).padStart(2, '0')}</Eyebrow>
              <span className="text-xl font-semibold">
                {CAPABILITIES[key].title}
              </span>
              <ChevronRight
                aria-hidden="true"
                size={20}
                className="ml-auto text-foreground-muted group-aria-pressed:text-primary-text"
              />
            </button>
          ))}
        </div>
        <Card featured className="reveal" aria-live="polite">
          <Eyebrow highlighted>
            {`AREA ${String(index).padStart(2, '0')} / ${String(CAPABILITY_ORDER.length).padStart(2, '0')}`}
          </Eyebrow>
          <h3 className="mt-6 text-3xl font-semibold">{item.title}</h3>
          <p className="mt-4 max-w-reading text-foreground-secondary">
            {item.description}
          </p>
          <BadgeList items={item.tags} className="mt-6" />
          <div className="mt-8 flex flex-wrap justify-between gap-3 border-t border-border-subtle pt-4">
            <Eyebrow>CONNECTED DISCIPLINES</Eyebrow>
            <Eyebrow>{item.connections}</Eyebrow>
          </div>
        </Card>
      </div>
      <div className="reveal mt-10 md:mt-12">
        <Eyebrow highlighted>STACK / 001</Eyebrow>
        <div className="mt-4 grid gap-6 md:grid-cols-3">
          {STACK.map((group) => (
            <div key={group.label}>
              <Eyebrow>{group.label}</Eyebrow>
              <BadgeList items={group.items} className="mt-3" />
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}

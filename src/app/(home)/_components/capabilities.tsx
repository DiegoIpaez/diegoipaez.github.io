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
    <section className="section" id="capacidades">
      <div className="section-header">
        <div className="reveal">
          <span className="section-kicker mono">02 / CAPACIDADES</span>
          <h2>
            Áreas distintas.
            <br />
            <span style={{ color: 'var(--accent)' }}>Una visión integral.</span>
          </h2>
        </div>
        <p className="reveal">
          Las tecnologías son herramientas. Lo importante es entender cómo se
          relacionan y cuándo tiene sentido utilizar cada una.
        </p>
      </div>
      <div className="capability-layout">
        <div
          className="capability-tabs reveal"
          role="group"
          aria-label="Áreas de conocimiento"
        >
          {CAPABILITY_ORDER.map((key, index) => (
            <button
              key={key}
              className="capability-tab"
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
              <span className="number mono">
                {String(index + 1).padStart(2, '0')}
              </span>
              <strong>{CAPABILITIES[key].title}</strong>
              <span className="plus">↗</span>
            </button>
          ))}
        </div>
        <article className="capability-detail reveal" aria-live="polite">
          <div className="detail-index mono" id="capabilityIndex">
            {`AREA ${String(index).padStart(2, '0')} / ${String(CAPABILITY_ORDER.length).padStart(2, '0')}`}
          </div>
          <h3 id="capabilityTitle">{item.title}</h3>
          <p id="capabilityDescription">{item.description}</p>
          <div className="tags" id="capabilityTags">
            {item.tags.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>
          <div className="detail-footer mono">
            <span>CONNECTED DISCIPLINES</span>
            <span id="capabilityConnections">{item.connections}</span>
          </div>
        </article>
      </div>
      <div className="stack-block reveal">
        <span className="detail-index mono">STACK / 001</span>
        <div className="stack-groups">
          {STACK.map((group) => (
            <div className="stack-group" key={group.label}>
              <span className="mono">{group.label}</span>
              <div className="tags">
                {group.items.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

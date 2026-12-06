import {
  CAPABILITIES,
  CAPABILITY_ORDER,
  type CapabilityKey,
} from "../utils/constants/capabilities.constant";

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
            <span style={{ color: "var(--accent)" }}>Una visión integral.</span>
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
          {CAPABILITY_ORDER.map((key, i) => (
            <button
              key={key}
              className="capability-tab"
              data-capability={key}
              aria-pressed={selected === key}
              onClick={() => onSelect(key)}
              type="button"
            >
              <span className="number mono">{String(i + 1).padStart(2, "0")}</span>
              <strong>{CAPABILITIES[key].title}</strong>
              <span className="plus">↗</span>
            </button>
          ))}
        </div>
        <article className="capability-detail reveal" aria-live="polite">
          <div className="detail-index mono" id="capabilityIndex">
            {`AREA ${String(index).padStart(2, "0")} / 07`}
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
    </section>
  );
}

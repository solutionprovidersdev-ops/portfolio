import { Reveal } from "./Reveal";

/**
 * The one dark band on the page. Used exactly once: a second would turn a
 * two-value page into a striped one and the inversion would stop meaning
 * anything.
 *
 * The highlighted words carry the three tints. This is the only place other
 * than the work cards where --tint-2 and --tint-3 appear.
 */
const LINES = [
  { lead: "I build", mark: "front.", tint: "var(--accent)" },
  { lead: "I build", mark: "back.", tint: "var(--tint-2)" },
  { lead: "I ship", mark: "it live.", tint: "var(--tint-3)" },
] as const;

export function Manifesto() {
  return (
    <section className="band-invert">
      <div className="px-5 py-20 sm:px-8 sm:py-24 lg:px-16 lg:py-24">
        <p className="t-label mb-10">{"// Manifesto"}</p>

        {/*
          The band is the three slabs and nothing else. A paragraph used to sit
          beside them explaining the same idea in sentences; it was cut because
          the slabs already say it in three words a line, and anything added
          here competes with them rather than supporting them. The space to
          their right is meant to be empty.
        */}
        <Reveal>
          <p
            className="t-display"
            style={{
              fontSize: "clamp(2.25rem, 7.3vw, 8.75rem)",
              lineHeight: "1",
            }}
          >
            {LINES.map((line) => (
              <span key={line.mark} className="block">
                <span className="inline-block w-[4.6em] sm:w-[3.2em]">
                  {line.lead}
                </span>
                <span className="hl" style={{ background: line.tint }}>
                  {line.mark}
                </span>
              </span>
            ))}
          </p>
        </Reveal>
      </div>
    </section>
  );
}

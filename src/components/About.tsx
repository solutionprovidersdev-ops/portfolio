import { about, site } from "@/content/site";
import { Reveal } from "./Reveal";
import { SectionHead } from "./SectionHead";

export function About() {
  return (
    <section id="about" className="px-5 py-20 sm:px-8 lg:px-16 sm:py-28">
      <SectionHead index="04" title="Who you'd be hiring" meta="// About" />

      <div className="mt-10 grid gap-x-12 gap-y-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,22rem)]">
        <Reveal>
          <div className="space-y-5">
            {about.paragraphs.map((paragraph, i) => (
              <p key={i} className="t-body max-w-[66ch] !text-[0.9375rem]">
                {paragraph}
              </p>
            ))}
          </div>
        </Reveal>

        <Reveal delay={90}>
          <dl className="space-y-5">
            {[
              ["Based in", site.locationLine],
              ["Education", about.education],
              ["Hours", site.timezone],
              ["Reply time", "Within a working day"],
            ].map(([term, value]) => (
              <div key={term}>
                <dt className="t-label mb-1.5">{term}</dt>
                <dd className="text-[0.8125rem] leading-relaxed">{value}</dd>
                <hr className="rule-dash mt-4" />
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}

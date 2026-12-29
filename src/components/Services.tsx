import { services } from "@/content/site";
import { Reveal } from "./Reveal";
import { SectionHead } from "./SectionHead";

/** Same numbered-row rhythm as the stack, so the page keeps one grammar. */
export function Services() {
  return (
    <section id="services" className="px-5 py-20 sm:px-8 lg:px-16 sm:py-28">
      <SectionHead index="03" title="How I can help" meta="// Ways in" />

      <ol>
        {services.map((service, i) => (
          <li key={service.title}>
            <Reveal delay={i * 60}>
              <div className="row-flood -mx-3 grid grid-cols-[4rem_1fr] items-start gap-x-5 gap-y-3 px-3 py-10 sm:gap-x-8 lg:grid-cols-[4rem_minmax(0,26rem)_1fr] lg:items-center">
                <span className="row-num font-display text-ink/25 text-[2.5rem] leading-none font-bold tracking-tight tabular-nums">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="t-h3 col-start-2">{service.title}</h3>
                <p className="t-body col-span-2 max-w-[62ch] lg:col-span-1 lg:col-start-3 lg:justify-self-end">
                  {service.body}
                </p>
              </div>
            </Reveal>
            <hr className="rule-dash" />
          </li>
        ))}
      </ol>
    </section>
  );
}

import { faqs } from "@/content/site";
import { Reveal } from "./Reveal";
import { SectionHead } from "./SectionHead";

/**
 * Native <details>, so the answers are real text in the HTML whether or not
 * anyone opens them — which is what makes the FAQ worth having for search at
 * all — and keyboard support comes for free.
 */
export function Faq() {
  return (
    <section id="faq" className="px-5 py-20 sm:px-8 lg:px-16 sm:py-28">
      <SectionHead index="05" title="Before you email" meta="// Questions" />

      <div className="mt-6">
        {faqs.map((faq, i) => (
          <Reveal key={faq.question} delay={Math.min(i, 5) * 45}>
            {/*
              The row is the grid, so an open answer sits BESIDE its question
              rather than below and to the right of it, which read as a stray
              paragraph. The marker stays next to the question it controls
              instead of being flung to the far edge.
            */}
            <details className="faq-row group relative -mx-3 px-3 lg:grid lg:grid-cols-[minmax(0,32rem)_1fr] lg:items-start lg:gap-x-16">
              <summary className="cursor-pointer list-none py-7 pr-10 [&::-webkit-details-marker]:hidden">
                <h3 className="text-[1.0625rem] leading-snug font-medium">
                  {faq.question}
                </h3>
                <span
                  aria-hidden="true"
                  className="text-ink-3 group-hover:text-ink absolute top-7 right-3 text-2xl leading-none transition-transform duration-300 group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="t-body max-w-[78ch] pb-7 lg:py-7">{faq.answer}</p>
            </details>
            <hr className="rule-dash" />
          </Reveal>
        ))}
      </div>
    </section>
  );
}

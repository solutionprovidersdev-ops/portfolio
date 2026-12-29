import { alsoBuilt, projects } from "@/content/site";
import { Reveal } from "./Reveal";
import { SectionHead } from "./SectionHead";

/**
 * Selected work, as a sideways rail of solid colour blocks.
 *
 * Each project gets its own tint so the cards stay distinguishable while
 * scrolling; the fourth is the dark card, which both closes the rail and
 * carries the smaller builds without pretending they are headline projects.
 *
 * The rail is a plain overflow-x container with scroll snapping, so it works
 * with a trackpad, a touch swipe, shift+wheel, and the keyboard — no drag
 * handler, no library, and no custom scrollbar to get wrong.
 */
const TINTS = ["var(--accent)", "var(--tint-2)", "var(--tint-3)"] as const;

export function Work() {
  return (
    <section id="work" className="py-20 sm:py-28">
      <div className="px-5 sm:px-8 lg:px-16">
        <SectionHead
          index="01"
          title="Selected work"
          meta="// Scroll sideways &rarr;"
        />
      </div>

      {/*
        tabIndex, role and a label on the rail itself.

        The last card carries the smaller builds and holds no link, so it has
        nothing focusable inside it. Tabbing through the three project links
        scrolls those cards into view, and then stops: without a focus stop on
        the container there is no way to scroll any further, and three projects
        are unreachable. Chrome 127 and later hides this by making scroll
        containers keyboard-focusable on their own; Safari and Firefox do not,
        so the attribute has to be here.

        role="region" with a name is what makes the focus stop explicable: a
        screen reader announces a named region rather than a bare group, so
        landing on it reads as arriving somewhere instead of a dead tab stop.
      */}
      <div
        className="rail rail-inset mt-10 pb-4"
        tabIndex={0}
        role="region"
        aria-label="Selected work, scrolls sideways"
      >
        {projects.map((project, i) => (
          <Reveal
            key={project.name}
            delay={i * 70}
            className="w-[min(86vw,30rem)]"
          >
            <article
              className="proj-card on-tint border-ink text-ink flex h-full flex-col rounded-2xl border p-6 sm:p-7"
              style={{ background: TINTS[i % TINTS.length] }}
            >
              <p className="t-label !text-ink/60 mb-5">
                №{String(i + 1).padStart(2, "0")} &mdash; {project.period}
              </p>

              <h3 className="t-h3 mb-4">{project.name}</h3>

              <p className="mb-5 text-[0.8125rem] leading-relaxed">
                {project.problem}
              </p>

              {/*
                The heading is the project's own hard-part title, not a generic
                "The hard part" label. These lines were written and then never
                rendered; they are the sharpest writing on the site, and a
                specific heading gives the eye somewhere to land before the
                paragraph underneath, which is the densest text on the card.
              */}
              <p className="t-label !text-ink/60 mb-1.5">
                {project.hardPart.title}
              </p>
              <p className="mb-6 text-[0.75rem] leading-relaxed opacity-85">
                {project.hardPart.body}
              </p>

              <hr className="border-ink/30 mt-auto border-t border-dashed" />

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                <p className="text-[0.625rem] font-medium tracking-[0.1em] uppercase">
                  {project.stack.slice(0, 3).join(" · ")}
                </p>
                {project.url ? (
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="border-ink hover:bg-ink hover:text-paper inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[0.625rem] font-medium tracking-[0.1em] uppercase transition-colors"
                  >
                    <span className="dot-live" aria-hidden="true" />
                    {project.urlLabel ?? "Live"}
                  </a>
                ) : null}
              </div>
            </article>
          </Reveal>
        ))}

        {/* Closes the rail: same shape, inverted, for the smaller builds. */}
        <Reveal delay={projects.length * 70} className="w-[min(86vw,26rem)]">
          <div className="proj-card band-invert flex h-full flex-col rounded-2xl border border-[var(--ink)] p-6 sm:p-7">
            <p className="t-label mb-5">Also built</p>
            <ul className="space-y-5">
              {alsoBuilt.map((item) => (
                <li key={item.title}>
                  <h3 className="mb-1 text-[0.8125rem] font-medium">
                    {item.title}
                  </h3>
                  <p className="text-ink-2 text-[0.75rem] leading-relaxed">
                    {item.body}
                  </p>
                </li>
              ))}
            </ul>

            {/*
              The three cards before this one each end in a live dot and a
              domain you can open. This one had nothing, so a reader who had
              just clicked through to two working products arrived at three
              claims with no way to check any of them, and the card went quiet
              about why. A stated reason reads better than a gap.

              It also gives this card the one piece of structure it shares with
              the others: the same dashed rule pushed to the bottom.
            */}
            <hr className="border-ink/30 mt-auto border-t border-dashed" />
            <p className="text-ink-2 mt-4 text-[0.6875rem] leading-relaxed">
              Earlier work. None of it is public, so there is nothing here to
              click.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

import { about } from "@/content/site";
import { Reveal } from "./Reveal";
import { SectionHead } from "./SectionHead";

/**
 * The stack, as numbered rows rather than one undifferentiated cloud of chips.
 * Grouping is what turns "39 technologies" into "this person can take a
 * product from a screen to a deploy" — the groups say more than the names do.
 */
export function Stack() {
  const groups = Object.entries(about.stack);

  return (
    <section id="stack" className="px-5 py-20 sm:px-8 lg:px-16 sm:py-28">
      <SectionHead
        index="02"
        title="What I work with"
        meta="// Languages & tools"
      />

      <ol>
        {groups.map(([group, items], i) => (
          <li key={group}>
            <Reveal delay={i * 60}>
              <div className="row-flood -mx-3 grid grid-cols-[4rem_1fr] items-start gap-x-5 gap-y-5 px-3 py-10 sm:gap-x-8 lg:grid-cols-[4rem_minmax(0,22rem)_1fr] lg:items-center">
                <span className="row-num font-display text-ink/25 text-[2.5rem] leading-none font-bold tracking-tight tabular-nums">
                  {String(i + 1).padStart(2, "0")}
                </span>

                <h3 className="t-h3 col-start-2">{group}</h3>

                <ul className="col-span-2 flex flex-wrap gap-2.5 lg:col-span-1 lg:col-start-3 lg:justify-end">
                  {items.map((item) => (
                    <li key={item} className="tag">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
            <hr className="rule-dash" />
          </li>
        ))}
      </ol>
    </section>
  );
}

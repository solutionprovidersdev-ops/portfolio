import { hero, site } from "@/content/site";
import { PhotoSlot } from "./PhotoSlot";
import { Arrow } from "./Arrow";

/**
 * The name is the hero. It is set as large as the viewport allows and overlaps
 * the portrait frame, which is what gives the block depth without any effect.
 *
 * The two name lines are separate elements rather than one wrapped heading so
 * the second can be indented independently; the <h1> wraps both so the page
 * still has exactly one, and the accessible name reads as the full name
 * followed by the real headline, which is the thing worth indexing.
 */
export function Hero() {
  const [first, ...rest] = site.name.split(" ");
  const last = rest.join(" ");

  return (
    <section
      id="top"
      className="px-5 pt-16 pb-16 sm:px-8 sm:pt-20 sm:pb-24 lg:px-16 lg:pt-24"
    >
      <div className="relative">
        <h1>
          <span className="sr-only">
            {site.name}. {hero.headline}
          </span>
          <span aria-hidden="true" className="t-display block">
            {first}
          </span>
          <span
            aria-hidden="true"
            className="t-display relative z-20 block sm:ml-[8vw] lg:ml-[14vw]"
          >
            {last}
          </span>
        </h1>

        {/*
          The portrait sits behind the second name line on wide screens and
          below everything on a phone, where overlapping type on a face at
          375px just makes both unreadable.
        */}
        <div className="pointer-events-none mt-8 max-w-[16rem] lg:absolute lg:top-0 lg:right-0 lg:z-10 lg:mt-0 lg:w-[22%] lg:max-w-[18rem]">
          <PhotoSlot />
        </div>

        {/* The badge that straddles the two name lines. */}
        <span
          aria-hidden="true"
          className="badge-breathe absolute top-[26%] left-[44%] z-20 hidden aspect-square items-center justify-center rounded-full border-solid bg-paper-2 lg:flex"
        >
          <span className="font-display leading-none font-bold tracking-tight uppercase">
            Dev
          </span>
        </span>
      </div>

      {/* The stat row that sat here was removed: the products below say the
          same thing with evidence rather than numbers. */}
      <div className="relative z-20 mt-10 lg:mt-14 lg:w-[68%]">
        <p className="t-body mb-7 max-w-[58ch]">{hero.subline}</p>
        <div className="flex flex-wrap items-center gap-3">
          <a href={hero.primaryCta.href} className="pill pill-solid">
            {hero.primaryCta.label}
            <Arrow />
          </a>
          <a href={hero.secondaryCta.href} className="pill pill-ghost">
            {hero.secondaryCta.label}
          </a>
        </div>
      </div>
    </section>
  );
}

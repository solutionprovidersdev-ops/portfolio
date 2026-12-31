/**
 * The lime band across the very top. It is decoration, so the visible track is
 * hidden from assistive tech and the words are not repeated to a screen
 * reader — there is a single readable copy in the markup for anyone who wants
 * it, and the repeats exist only so the loop has no seam.
 */
const PHRASES = [
  "Building front and back",
  "Shipping real products",
  "Next.js and TypeScript",
  "APIs and databases",
  "Auth and payments",
  "AI that does something useful",
] as const;

/*
  The loop slides the track by half its width, so each half must be at least as
  wide as the viewport or a gap opens before it restarts. One run of phrases is
  about 1550px; three cover screens up to roughly 4600px.
*/
const RUNS_PER_HALF = 3;

export function Ticker() {
  const run = Array.from({ length: RUNS_PER_HALF * 2 }, () => PHRASES).flat();

  return (
    <div className="border-ink bg-accent marquee border-b-2">
      <p className="sr-only">{PHRASES.join(". ")}.</p>
      <div className="marquee-track" aria-hidden="true">
        {run.map((phrase, i) => (
          <span
            key={`${phrase}-${i}`}
            className="flex items-center gap-7 px-[0.875rem] py-[0.6875rem] text-[0.8125rem] font-bold tracking-[0.08em] whitespace-nowrap uppercase"
          >
            {phrase}
            <span className="ast text-[0.8125rem] font-bold">✳</span>
          </span>
        ))}
      </div>
    </div>
  );
}

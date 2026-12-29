/**
 * Every section opens the same way: a bracketed index, an oversized title, and
 * a mono note pushed to the right margin. The repetition is the point — it is
 * what makes a long single page feel like a document rather than a scroll.
 */
export function SectionHead({
  index,
  title,
  meta,
}: {
  index: string;
  title: string;
  meta?: string;
}) {
  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
        <h2 className="flex items-end gap-3">
          <span className="t-label mb-2 shrink-0">({index})</span>
          <span className="t-h2">{title}</span>
        </h2>
        {meta ? <p className="t-label mb-2">{meta}</p> : null}
      </div>
      <hr className="rule-dash mt-5 mb-2" />
    </>
  );
}

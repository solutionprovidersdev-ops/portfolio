import Image from "next/image";
import portrait from "../../public/portrait.webp";

/**
 * The portrait.
 *
 * The source is a colour photo in a garden. It is duotoned into the site's own
 * paper-to-ink range before it ever reaches the project, which does two jobs at
 * once: it drops the sky, foliage and terracotta that would otherwise smuggle a
 * fourth and fifth colour past the palette, and it flattens a busy background so
 * the subject reads first.
 *
 * Served as WebP: with images.unoptimized set for Workers, next/image hands
 * the file over untouched, so the encoding has to be right in the source
 * rather than negotiated per request.
 *
 * The slot is deliberately small. The source photo is a wide shot with the
 * subject about four metres away, so a crop tight enough to read as a portrait
 * is only ~400px wide in the original and the shipped file is already an
 * upscale of that. At 18rem (288px) the 600px file is a true 2x on a retina
 * screen; at the 23rem it used to be, it was 1.6x and visibly soft. Enlarging
 * this again needs a new photo, not a bigger number here.
 *
 * loading="eager" + fetchPriority="high": the slot sits above the fold beside
 * the h1, so it must not lazy-load and pop in late. NOT `priority` — that prop
 * is deprecated as of Next.js 16 and is silently ignored, which is exactly how
 * it got missed here the first time. Deliberately not `preload` either: the h1
 * is the likelier LCP element, and the docs rule out combining preload with an
 * explicit loading value.
 */
export function PhotoSlot() {
  return (
    <div className="border-ink bg-paper-2 relative aspect-[3/4] overflow-hidden rounded-2xl border">
      <Image
        src={portrait}
        alt="Sahil Rana"
        fill
        loading="eager"
        fetchPriority="high"
        sizes="(min-width: 1024px) 18rem, 16rem"
        className="object-cover"
        placeholder="blur"
      />
    </div>
  );
}

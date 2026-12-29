import { ImageResponse } from "next/og";
import { hero, site } from "@/content/site";

export const alt = `${site.name} — ${site.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/*
  Generated at build time.

  This mirrors the page's own hierarchy rather than inventing a layout: the
  name is the hero on the site, with a lime badge above it and the headline
  playing a supporting role, so the card is built the same way. Someone who
  sees this in a chat app and then opens the link should recognise the second
  thing from the first.

  The colours are the light-theme tokens from globals.css, written out longhand
  because Satori cannot read CSS custom properties. If a token changes there,
  change it here too — this file drifted once already and spent a while showing
  an off-white-and-rust card for a cream-and-lime site.

  Typography is the @vercel/og default, NOT the site's Oswald. Satori needs a
  .ttf or .otf and next/font only caches woff2, and Google ships Oswald solely
  as a 168 KB variable font that Satori would render at regular weight anyway.
  Uppercase with tight tracking gets close enough to the display face to read
  as the same family of design; a real match would mean committing a font file
  for one image.
*/
export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: "#f6e6d9",
        color: "#14160d",
        padding: 72,
      }}
    >
      <div style={{ display: "flex" }}>
        {/* The site's .pill-solid badge: lime fill, dark ink. */}
        <div
          style={{
            display: "flex",
            background: "#d1e030",
            color: "#14160d",
            borderRadius: 999,
            padding: "14px 28px",
            fontSize: 22,
            letterSpacing: 3,
            textTransform: "uppercase",
          }}
        >
          {site.role}
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
        {/* The name is the hero here exactly as it is on the page. */}
        <div
          style={{
            display: "flex",
            fontSize: 132,
            lineHeight: 1,
            letterSpacing: -5,
            textTransform: "uppercase",
            fontWeight: 700,
          }}
        >
          {site.name}
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 36,
            lineHeight: 1.25,
            letterSpacing: -1,
            color: "#4e5243",
            maxWidth: 900,
          }}
        >
          {hero.headline}
        </div>
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          borderTop: "2px solid #9fcd7a",
          paddingTop: 28,
          fontSize: 26,
        }}
      >
        {/* accent-deep, not accent: lime on cream is about 2:1 and unreadable. */}
        <span style={{ color: "#7e8a12" }}>
          {site.url.replace(/^https?:\/\//, "")}
        </span>
        {/*
            site.location is just "IN", which is too terse to balance the domain,
            and the email would put a scrapable address into an image that social
            platforms cache. The domain alone is enough.
          */}
      </div>
    </div>,
    size,
  );
}

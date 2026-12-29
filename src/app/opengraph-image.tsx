import { ImageResponse } from "next/og";
import { hero, site } from "@/content/site";

export const alt = `${site.name} — ${site.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/**
 * Generated at build time. Uses the default system font rather than shipping a
 * .ttf; swap in a real font file here if you want Fraunces on the card.
 *
 * The colours below are the light-theme tokens from globals.css, written out
 * because Satori cannot read CSS custom properties. If you change a token
 * there, change it here too, or the share card slowly stops matching the site.
 */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#fcfbf8",
          color: "#17160f",
          padding: 80,
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 22,
            letterSpacing: 4,
            textTransform: "uppercase",
            color: "#6f6b60",
          }}
        >
          {site.role}
        </div>

        <div
          style={{
            display: "flex",
            fontSize: 62,
            lineHeight: 1.1,
            letterSpacing: -2,
            maxWidth: 940,
          }}
        >
          {hero.headline}
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid #e3dfd4",
            paddingTop: 32,
            fontSize: 30,
          }}
        >
          <span>{site.name}</span>
          <span style={{ color: "#8f3c1d" }}>
            {site.url.replace(/^https?:\/\//, "")}
          </span>
        </div>
      </div>
    ),
    size,
  );
}

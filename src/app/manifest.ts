import type { MetadataRoute } from "next";

import { seo, site } from "@/content/site";

/**
 * Served at /manifest.webmanifest. Mostly this is what makes the page behave
 * sensibly when someone saves it to a phone home screen: the right name, the
 * right icon, and a background that matches the page instead of flashing
 * white. Both colours are --paper from globals.css.
 */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: seo.title,
    short_name: site.name,
    description: seo.description,
    start_url: "/",
    display: "standalone",
    background_color: "#f6e6d9",
    theme_color: "#f6e6d9",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
    ],
  };
}

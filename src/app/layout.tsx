import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Oswald } from "next/font/google";
import { seo, site } from "@/content/site";
import "./globals.css";

/**
 * Display serif. Variable, with optical sizing — the CSS drives `opsz` up at
 * large sizes for the high-contrast cut Fraunces was drawn for. WONK stays 0.
 */
/*
 * Two faces, and the split is the point.
 *
 * Oswald is a condensed grotesque: it only earns its keep set very large and
 * very tight, which is why it is used for display and nothing else. At body
 * size it is cramped and hard to read.
 *
 * JetBrains Mono carries EVERYTHING else — labels, body copy, nav, tags. Body
 * text in a monospace is the single thing that makes a page read as written by
 * a developer rather than designed for one. It is also why line lengths here
 * are shorter than usual: a monospace runs roughly 15% wider than a
 * proportional face at the same size, so ~62ch of mono is about 70ch of sans.
 */
const oswald = Oswald({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
});

const headScript = `(function(){try{var t=localStorage.getItem("theme");if(t==="dark"||t==="light")document.documentElement.setAttribute("data-theme",t)}catch(e){}if(!("scrollRestoration" in history))return;history.scrollRestoration="manual";var r=false;try{var n=performance.getEntriesByType("navigation")[0];r=n?n.type==="reload":performance.navigation&&performance.navigation.type===1}catch(e){}var go=function(){if(r){try{if(location.hash){history.replaceState(null,"",location.pathname+location.search)}}catch(e){}window.scrollTo(0,0);return}var h=location.hash;if(!h||h.length<2)return;var el=null;try{el=document.querySelector(h)}catch(e){}if(el){el.scrollIntoView({behavior:"instant",block:"start"})}};if(document.readyState==="loading"){document.addEventListener("DOMContentLoaded",go,{once:true})}else{go()}})()`;

/**
 * Paints the browser's own UI (the address bar on Android, the title bar of an
 * installed window) to match the page, so the site does not end at a strip of
 * someone else's grey. Values are --paper from globals.css, light and dark.
 */
export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f6e6d9" },
    { media: "(prefers-color-scheme: dark)", color: "#14160d" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: seo.title,
    template: `%s · ${site.name}`,
  },
  description: seo.description,
  keywords: [...seo.keywords],
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  publisher: site.name,
  alternates: { canonical: "/" },
  category: "technology",
  openGraph: {
    type: "profile",
    url: site.url,
    title: seo.title,
    description: seo.description,
    siteName: site.name,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: seo.title,
    description: seo.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-theme="light"
      suppressHydrationWarning
      className={`${oswald.variable} ${jetbrains.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: headScript }} />
      </head>
      <body className="bg-paper text-ink flex min-h-full flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-full focus:border-2 focus:border-[var(--ink)] focus:bg-[var(--accent)] focus:px-6 focus:py-3 focus:text-[0.8125rem] focus:font-bold focus:tracking-[0.06em] focus:text-[var(--ink)] focus:uppercase"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}

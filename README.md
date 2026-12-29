# Portfolio

A single-page freelance portfolio. Next.js 16 (App Router), React 19, Tailwind 4,
TypeScript. Everything prerenders to static HTML except the contact form's
server action.

**Type:** Fraunces (display serif, variable — the CSS drives its `opsz` axis up
at large sizes and keeps `WONK` at 0), Plus Jakarta Sans (body), IBM Plex Mono
(labels). All three are wired through CSS variables in `globals.css`, so
swapping a font means changing the import in `layout.tsx` and one variable.

**Theme:** light by default, with a toggle in the nav. The choice persists in
`localStorage` and is applied by an inline script in `<head>` before first
paint, so a returning dark-mode visitor never sees a flash of light. The site
deliberately does *not* follow `prefers-color-scheme` — light is the intended
default for everyone on a first visit.

---

## Running it

```bash
npm run dev     # http://localhost:3000
npm run build   # production build
npm run lint
```

---

## Making it yours

**Almost everything you need to change lives in one file: `src/content/site.ts`.**
It is typed, so if you break the shape the build tells you. Every placeholder is
marked with a `// TODO` comment.

In rough order of importance:

The content is already filled in from your CV. Two rules it follows, which are
worth keeping:

- **No employer names.** The *products* are named — Piltox, BetsFunder,
  Accolade — because they are publicly launched under those names and the
  links are the proof.
- **No invented numbers.** Nothing here claims a metric, because none have been
  supplied. Every "where it stands" line is simply what the product is.
- **All three projects are described the same way**, built front to back, no
  "sole developer" or per-project caveats about who built what.

### Keeping the voice

The copy is deliberately written to not read like AI wrote it. If you add or
edit anything, keep to these, because they are what gives it away:

- **No em dashes.** Not one in the visible copy. Use a comma, a full stop, or
  rewrite the sentence. This is the single biggest tell.
- **Use contractions.** "I'll", "don't", "it's", "that's". Writing "I do not"
  and "it is" throughout is the second biggest tell.
- **Straight apostrophes**, not curly ones. Mixing the two looks careless.
- **Vary your sentence length.** Three evenly balanced clauses in a row reads
  like a machine. Short fragments are fine. Good, even.
- **Avoid tidy triads.** "Fast, reliable and scalable" is filler. Say the
  specific thing instead.
- **Skip the precious phrasing.** No "unglamorous care", no "testament to",
  no "it's not just X, it's Y".

Ordinary hyphens in compound words (`skill-based`, `half-built`) are normal
English and are fine. It is the long dash that reads as machine-written.

1. **`projects`** — the three case studies, already written from your CV. If you
   ever get real figures — users, load time, conversion, revenue — add them,
   because a number beats a description. Do not make one up to fill the space:
   these products are live and checkable, and a client who checks and finds it
   hollow is a client lost.
2. **`hero.headline`** — one sentence saying who you help and what you build.
   This is the page's only `<h1>` and the OG card headline, so it carries most
   of the on-page SEO weight.
3. **`seo.title` / `seo.description`** — what shows in Google results. Keep the
   title under ~60 characters and the description around 150–160, and write the
   description as ad copy rather than a summary: it is what someone reads while
   deciding whether to click.
4. **`faqs`** — replace the money and availability answers with your real ones.
   Vague answers about budget just move the awkward conversation later.
5. **`site.email` / `site.url` / `socials`** — the real ones.
6. **`about.paragraphs`** — written like a person, not a résumé.
7. **`hero.stats`** — three facts. Delete the section if the numbers are not
   flattering yet; absent beats weak.

The design tokens (colours, type scale) are at the top of `src/app/globals.css`.
Change them there and both themes follow. If you retune the colours, re-check
contrast — every foreground token currently clears WCAG AA (4.5:1) against the
background in both themes, and `--ink-3` in particular carries 11px form labels,
which is the easiest text on the page to make unreadable by accident.

---

## What was done for SEO, and what it can realistically do

On the page:

- One `<h1>`, a clean `h2`/`h3` outline, and real prose rather than a skills grid
- Title, meta description, canonical URL, Open Graph and Twitter tags, all
  generated from `seo` in `site.ts`
- `sitemap.xml` and `robots.txt`
- A build-time Open Graph image so shared links are not bare text
- Structured data (`src/components/JsonLd.tsx`) in three graphs: **Person** so a
  search for your name returns you with your links, **ProfessionalService** so
  your services and their keywords are machine-readable, and **FAQPage** so the
  FAQ answers are eligible to be shown directly in results
- The FAQ uses native `<details>`, so every answer is real text in the HTML
  whether or not a visitor opens it

**What this will not do.** A one-page portfolio realistically ranks for your
name and maybe one narrow service-plus-stack phrase. It is not going to
out-rank Toptal or Upwork for "hire a React developer", and no amount of
keyword tuning changes that — those pages have years of links behind them.
The things that would actually move you up are off-page and slow: a real domain
you keep, inbound links from clients and open-source work, and writing. If you
later want search to be a genuine lead channel rather than a formality, the
honest next step is a `/blog` with a handful of genuinely useful posts, not more
tuning of this page.

Also worth knowing: the structured data describes claims the visible page
actually makes. Keep it that way. Marking up services or FAQs that are not on
the page is what earns a manual penalty.

---

## The project screenshots

`public/work/*.webp` are screenshots of your three live products, captured on
2026-12-22. Piltox and BetsFunder come from their public pages; Accolade comes
from the signed-in app, specifically the profile page in its "Profile page"
view, because that is the view that actually shows the product doing its job.
The dashboard, grid view and list view were all empty states or grey skeletons
and would have read as an unfinished app.

The Accolade shot is of a **test account** (`ceilloissahovoi`, a yopmail
address, phone `9876543210`). No real person's data is on the page, but the
portfolio images in it are whatever was seeded into that account. If those
images are not yours to publish, change the account's portfolio items and
recapture.

All three are cropped to **1400x580**. That is
not decorative: `Work.tsx` sets a fixed `aspect-[1400/580]` so each row
reserves its space before the image arrives and nothing jumps under the
reader's eyes. Replace one with a different shape and that row will shift on
load.

To replace one, overwrite the file at the same size and keep the `imageAlt` in
`site.ts` accurate. Two things worth knowing if you do:

- The dev server caches optimised images. After swapping a file, delete
  `.next/cache/images` or you will keep seeing the old one and think the swap
  failed.
- Crop off the browser's scrollbar if you captured in a browser. It shows up as
  a dark strip down the right edge and looks like a rendering bug.

**Accolade points at `app.accolade.works`**, the application itself, which is
what you asked for. Worth remembering that it redirects to a sign-in wall for
anyone not already logged in, so a visitor clicking it lands on a login form
rather than on the product. `accolade.works` is the marketing site if you ever
want the softer landing instead.

## Icons

`src/app/favicon.ico`, `icon.png` and `apple-icon.png` are an "S" on the
terracotta accent colour, generated by a throwaway script rather than drawn by
hand. Next.js picks these up by filename and writes the markup itself.
`public/icon-192.png` and `icon-512.png` are the same mark at the sizes the web
manifest asks for; the manifest cannot depend on the `app/icon.png` route
because that one is served under a hashed URL.

If you ever get a real wordmark, replace all five and delete nothing else.

## Wiring up email

**The contact form is not connected to an email provider yet.** It validates,
throttles and catches bots, but with no provider configured it tells the visitor
it could not send and points them at your email address instead. That is
deliberate — a form that silently swallows leads is worse than no form.

`src/lib/email.ts` talks to Resend's REST API directly, so there is no SDK to
install and nothing that assumes a particular host. The moment all three
variables are present the form starts sending; no code change needed.

### 1. Get a key

Sign up at [resend.com](https://resend.com), then **API Keys → Create**. Sending
permission is all it needs.

### 2. Decide what it sends FROM

| Situation | `CONTACT_FROM` | Catch |
| --- | --- | --- |
| No domain yet | `onboarding@resend.dev` | Resend's shared test sender needs no verification, but **only delivers to the address your Resend account is registered with**. Anything else returns 403. Fine here, since the only recipient is you — set `CONTACT_TO` to that same address. |
| Domain verified | `Portfolio <noreply@yourdomain.com>` | Resend's docs say not to leave the test sender in production. |

### 3. Set the variables

Locally, copy `.env.example` to `.env.local` and fill it in.

In production on Cloudflare Workers, these are **secrets, not plain vars** —
they must not land in `wrangler.jsonc`, which is committed:

```bash
npx wrangler secret put RESEND_API_KEY
npx wrangler secret put CONTACT_FROM
npx wrangler secret put CONTACT_TO
```

| Variable | What it is |
| --- | --- |
| `RESEND_API_KEY` | From the Resend dashboard |
| `CONTACT_FROM` | Sender address — see the table above |
| `CONTACT_TO` | Your real inbox, where enquiries land |

Replies go to the visitor's own address via `reply_to`, so you can answer
straight from your inbox.

---

## What is in here

```
src/
├─ content/site.ts        ← all copy, all content. Start here.
├─ app/
│  ├─ layout.tsx          fonts, metadata, theme colour, the inline <head> script
│  ├─ page.tsx            composes the sections
│  ├─ actions.ts          contact form server action (validation, honeypot, throttle)
│  ├─ globals.css         design tokens + typography primitives
│  ├─ opengraph-image.tsx social share card, generated at build time
│  ├─ manifest.ts         web manifest (home-screen name, icons, colours)
│  ├─ favicon.ico / icon.png / apple-icon.png
│  ├─ sitemap.ts / robots.ts
├─ components/
│  ├─ (one file per section, plus shared primitives)
│  ├─ ThemeToggle.tsx     light/dark, reads the DOM so it cannot desync
│  ├─ SmoothScroll.tsx    in-page links that never write a #hash
│  └─ MobileMenu.tsx      the small-screen nav panel
└─ lib/
   ├─ email.ts            Resend REST client
   ├─ rate-limit.ts       best-effort in-memory throttle
   └─ contact-types.ts    shared form state types

public/
├─ work/*.webp            product screenshots, all 1400x580
└─ icon-192.png, icon-512.png   referenced by the web manifest
```

---

## Deliberate choices worth knowing about

- **No CMS, no MDX.** Content is a typed TS file. At three projects that is the
  right trade; past roughly ten, move to MDX or a CMS.
- **Rate limiting is in-memory** (`src/lib/rate-limit.ts`), so it resets on
  deploy and does not coordinate across instances. It stops casual form-mashing,
  not a determined spammer. If real abuse shows up, move it to Upstash Redis or
  put Vercel BotID in front of the action.
- **In-page links never put a #hash in the URL.** `SmoothScroll.tsx` intercepts
  clicks on `a[href^="#"]`, scrolls to the section itself and skips the history
  entry, so the address bar stays on `/` no matter how much you navigate. The
  links keep real `href` values, so they still work with JavaScript off and are
  still announced properly by screen readers. Focus moves to the target section
  as well, otherwise a keyboard user activates the link, the page scrolls, and
  their focus is still stranded up in the nav.
- **A refresh always starts at the top.** The browser's scroll restoration is
  switched off in the `<head>` script, because being dropped back mid-section
  on reload is disorienting on a one-page site. That script also handles the
  one case where a hash can still appear: someone opening a `/#work` link
  directly.

  It keys off the **navigation type**, not the hash. An earlier version keyed
  off the hash and was subtly broken: back when nav clicks did write a hash, it
  stuck in the URL forever, so every later refresh looked like a deliberate
  section visit and restored the old scroll position. Only a hard refresh
  escaped it.
- **Each project carries a "hard part" note.** Everything else in a project row
  says you shipped something; that block is the only thing that says you
  understood what was difficult about it, and it is what a technical reader
  actually weighs you on. It is styled deliberately against the grain of the
  rest of the page: panelled, monospace heading, tighter measure, so it reads
  as engineering rather than as more editorial prose. Keep it about the
  *problem*. Do not put an implementation claim in there you could not defend
  on a call.
- **The small-screen nav is a panel, not a cramped bar.** Below 640px the three
  section links and the contact button move into a menu, because the name, the
  links, the theme toggle and the button together do not fit on a 320px phone
  without everything getting squeezed. The theme toggle deliberately stays out
  in the bar: changing the theme should not mean opening a menu first. Escape
  closes the panel and returns focus to the button that opened it, and the
  panel closes itself on the way up to desktop so `aria-expanded` never
  describes a menu that is no longer there.
- **The FAQ is plain `<details>`, not a JS accordion.** It works before
  hydration, is keyboard accessible for free, and keeps the answers in the HTML.
- **The nav hides its section links below 640px.** On a single scrolling page
  that is a reasonable trade against a hamburger menu; "Get in touch" stays
  visible at every width. Add a menu if you later add real routes.
- **`new Date()` in the footer runs at module scope, not during render.** Cache
  Components treats a current-time read inside a component as runtime data and
  refuses to prerender it.

## Motion

All of it is CSS scroll-driven animation (`animation-timeline`), not JavaScript.
No scroll handlers run on the main thread and the bundle does not grow. Three
things move:

- **Section labels, headings and repeated items** fade and lift as they enter.
- **Project screenshots** drift a little inside their frames while you scroll
  past. They are scaled slightly to give the drift somewhere to go, otherwise
  the image edges would pull away from the frame.
- **A progress line** along the bottom of the sticky header.

There is also a hero word-by-word reveal, a hover push on each project
screenshot, and a `<details>` that grows open instead of snapping (via
`interpolate-size`, itself behind `@supports`).

Two guards in `globals.css` are load-bearing, so do not unwrap them:

- `@supports (animation-timeline: view())` — the reveal starts at `opacity: 0`.
  In a browser without scroll timelines, without this guard that content would
  be invisible forever with nothing to bring it back.
- `@media (prefers-reduced-motion: no-preference)` — the blanket `reduce` block
  further down the file can cut animation *durations*, but it cannot undo an
  `opacity: 0` starting state. So reduced motion has to be opted into here, not
  cancelled later.

One thing that looks wrong and is not: the reveal is applied to whole project
rows, which are taller than the viewport. That seems like it should leave you
reading half-faded text, but a view timeline clamps the `entry` range for an
over-tall subject, so the fade finishes while the row's top edge is still in
the bottom sixth of the screen. Measured, not assumed: opacity is 0.17 with the
row top at the fold and 1.0 by the time it is 68% up the screen, and the
heading only appears later still.

One trap worth knowing, because it cost a bug here: the screenshot hover zoom
sits on a wrapper (`.shot-zoom`), not on the image. The image is already
running the scroll-drift animation, and an animated property **beats an
ordinary declaration in the cascade** — a `:hover { transform: ... }` on that
same image is parsed, matched, and then silently ignored. Two elements, two
transforms, which compose through nesting. If you ever merge them back onto one
element, the hover will quietly stop working with no error anywhere.

## Width, and the full-bleed experiment

The page is a centred 84rem (1344px) column. Full bleed was built and reverted,
and the reasons are worth keeping:

- **The empty space does not go away, it moves inward.** Prose has to stay at a
  readable measure, so it cannot grow to fill the viewport even though images,
  panels and rules all can. The result was a hole in the middle of the hero and
  a dead band beside every block of text. Margin at the outer edge reads as
  deliberate; the same gap in the middle reads as broken.
- **It outgrew the screenshots.** They are 1400px wide. Full bleed put them in
  a 1410px slot, which is 1:1 at best and a 2x upscale on any retina screen.

At the current 763px slot the assets hold up: DPR 1 gets 828px (109% of ideal),
DPR 2 gets the full 1400px (92%). DPR 3 is soft at 61%, which is the price of
1400px sources and the reason to recapture at ~2800px before widening anything.

**`sizes` must track the rendered width.** next/image chooses which file to
download from that attribute, not from the layout, so a stale value silently
serves a small image into a big slot with no error anywhere. This bit once
already: it still said 700px after the frame had grown to 1410px.

## The ambient background

A flat fill reads as an empty screen, so `Ambient.tsx` adds two decorative
layers behind everything (`z-index: -1`, `pointer-events: none`, `aria-hidden`):

- **Grain** — a tiled SVG `feTurbulence` noise texture at very low opacity.
  This is what makes the surface read as paper. It is deliberately **static**:
  animated grain looks like television static and costs a repaint every frame.
- **Washes** — three enormous, very faint radial gradients that drift at
  different rates on a scroll timeline, which reads as depth.

**These values are contrast-constrained, not taste-constrained.** Both layers
tint the paper, which eats into the contrast of the palest text (`--ink-3`)
sitting directly on it. Measured in light mode: plain paper 5.14, plus grain
5.08, plus one wash 4.84, and 4.62 where two washes peak over the same text.
The AA floor is 4.5. Dark mode is worse, not better: there the washes *lighten*
the background, so they cost the pale text instead of the dark. At the first
values tried (wash 0.09, grain 0.08) dark `--ink-3` fell to **3.90** — a real
failure — which is why dark `--ink-3` is `#969184` rather than the `#8d887b` it
used to be, and why the dark wash and grain are lower than they look like they
should be.

If you want a stronger background, darken (light) or lighten (dark) `--ink-3`
first, then re-check. Do not just raise the wash.

One CSS trap, which bit here: in the `animation` shorthand a bare `linear` is
parsed as the animation **name**, not the timing function, and the easing then
silently falls back to `ease`. That parked the washes for the whole bottom half
of the page. The longhand properties are used instead, deliberately.

## Filling the page rather than animating it

A page that reads as empty is a density problem, and motion does not fix it.
Three deliberate space-fillers, all real content or honest decoration:

- **The hero's right column** is a status panel listing the three products and
  whether they are running, driven off `projects[].status`. If something goes
  offline, change `status` and that project's `outcome` line together, or the
  top of the page starts contradicting the middle of it.
- **Each project's left gutter** carries a large, very low contrast index
  numeral. It is `aria-hidden` and desktop-only; it exists purely because that
  column is short next to a tall one.
- **Services and the FAQ** each got a supporting line under the sticky heading,
  for the same reason.

## What the performance pass found

Measured on a production build, not guessed at. What a browser downloads for a
first visit:

| | compressed |
|---|---|
| HTML document | ~21 KB |
| JavaScript (all chunks) | ~155 KB |
| CSS | ~7 KB |
| Fonts (4 files) | ~168 KB |
| Screenshots (3) | ~53 KB |

Everything is prerendered as static HTML, the images are lazy with a reserved
aspect ratio so there is no layout shift, and the fonts are self-hosted by
`next/font` rather than fetched from Google at runtime.

**There is no big win left, and it is worth being honest about why.** The
JavaScript is mostly React itself, which comes with the framework. The fonts
are the design: Fraunces is 120 KB on its own, but it is the entire visual
identity of the page, and all three families are genuinely used (the small
uppercase labels really are Plex Mono at weight 500, so both mono weights earn
their place).

One thing that looked like a win and was not: Fraunces was being requested with
its `WONK` axis, which every rule in `globals.css` set to `0`, the default.
Dropping it saved **320 bytes**. The config was dead either way so the change
stayed, but it is not a performance improvement and is not claimed as one.

Note that `next start` serves uncompressed locally, so measuring there will
roughly triple the JavaScript and HTML figures. Vercel and most other hosts
compress at the edge; the numbers above are the compressed ones.

## Before you deploy

Five things, all of them small. They are the only gaps left.

- [ ] **Keep the availability claim true.** The FAQ says you can start "right
      now". That is the only place the site makes a claim about your
      availability, so change it there when you get booked up. Same for the
      rates in `faqs[0]` if they move. The hero no longer carries any numbers,
      so the only figures left on the page are the rates and the "six years" in
      the subline and About.
- [ ] **`site.url`** — the real domain. OG tags, the canonical link and the
      sitemap all depend on it.
- [ ] **Your GitHub URL** in `socials` — it was not on your CV.
- [ ] **Confirm the public email.** It is currently
      `solution.providers.dev@gmail.com`, taken from your CV's contact block.
      It will get scraped, so make sure that is the inbox you want it in. Your
      phone number is deliberately *not* on the site — a public page invites a
      lot of cold calls; add it only if you want them.
- [ ] **Connect Resend** (above), or delete the form and keep the mailto link.
- [ ] **Check the page on a real phone.** The layout is mobile-first but has
      not been verified on a real device.

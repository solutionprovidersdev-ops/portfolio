# Portfolio

The source for my portfolio site: a single page built with Next.js 16 (App
Router), React 19, Tailwind CSS 4 and TypeScript, deployed to Cloudflare Workers
through OpenNext.

Every page is prerendered to static HTML. The only code that runs per request is
the contact form's server action.

## Running it

```bash
npm install
npm run dev         # http://localhost:3000
npm run build       # production build
npm run lint
npm run cf:preview  # build and run in the Workers runtime locally
npm run cf:deploy   # build and deploy to Cloudflare
```

## Where things are

```
src/
├─ content/site.ts   all copy and content, typed
├─ app/              layout, metadata, share card, contact form action
├─ components/       one file per section, plus shared primitives
└─ lib/              email client, rate limit, form types
```

Colours and type styles are at the top of `src/app/globals.css`. The share card
and web manifest repeat a few of those colours because they cannot read CSS
variables, so update them together.

## Configuration

Copy `.env.example` to `.env.local` for local development.

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical origin. Read at build time, so set it when building. |
| `RESEND_API_KEY` | Resend API key with sending permission |
| `CONTACT_FROM` | Address enquiries are sent from |
| `CONTACT_TO` | Inbox enquiries are delivered to |

### Contact form

The form sends through [Resend](https://resend.com)'s REST API. In production,
set its three variables as Worker secrets, never in `wrangler.jsonc`:

```bash
npx wrangler secret put RESEND_API_KEY
npx wrangler secret put CONTACT_FROM
npx wrangler secret put CONTACT_TO
```

If any are missing, the form tells the visitor the message was not sent and
points them to email instead of failing silently.

## Design decisions

- **Content is a typed file, not a CMS.** For one page, that is less to run and
  the build catches mistakes.
- **Few dependencies.** Next.js and React are the only runtime packages. Scroll
  reveals use an `IntersectionObserver` and CSS rather than an animation library.
- **Content is visible without JavaScript.** Reveal effects are only applied once
  the page has hydrated, and the FAQ uses native `<details>`.
- **Accessibility.** In-page links move keyboard focus as well as scrolling,
  form errors are tied to their fields, and reduced-motion settings are honoured.
- **Rate limiting is best effort.** The contact form's counter lives in memory
  and is not shared between Worker isolates. A honeypot field catches simple bots.

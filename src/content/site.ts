/**
 * All site copy and content lives here. Components only lay it out, and the
 * metadata, share card and structured data are generated from it too.
 */

// ── Identity ────────────────────────────────────────────────────────────────
export const site = {
  name: "Sahil Rana",
  role: "Software developer",
  /**
   * Canonical origin. Feeds metadataBase, the canonical tag, OG tags, the
   * sitemap, robots.txt and the JSON-LD @ids — eleven call sites, which is
   * why it is read from one place.
   *
   * This is a BUILD-time value, not a runtime one. Every route prerenders
   * during `next build`, so the origin is already written into the HTML
   * before the worker is uploaded. A `vars` entry in wrangler.jsonc would be
   * read too late to have any effect; override it in the build environment
   * instead:
   *
   *   NEXT_PUBLIC_SITE_URL=https://sahilrana.dev npm run cf:deploy
   *
   * No trailing slash — paths are concatenated onto it.
   */
  url: (
    process.env.NEXT_PUBLIC_SITE_URL ??
    "https://portfolio.solution-providers-dev.workers.dev"
  ).replace(/\/+$/, ""),
  /** Public contact address, shown on the page and in the structured data. */
  email: "solution.providers.dev@gmail.com",
  location: "IN",
  locationLine:
    "Chandigarh, India. I work with teams across India, Europe and the US.",
  timezone: "IST (UTC+5:30)",
} as const;

/**
 * Search + social metadata.
 * title: under ~60 characters so Google does not truncate it.
 * description: ~150–160 characters, written as ad copy rather than a summary —
 *   it is what someone reads while deciding whether to click.
 */
export const seo = {
  title: "Sahil Rana · Software Developer",
  description:
    "Software developer, six years in. I build complete web products start to finish, from the interface down to the database. React, Next.js, TypeScript, NestJS, Postgres.",
  // No keywords array: Google has ignored the meta keywords tag since 2009.
} as const;

/**
 * Profiles shown in the contact section.
 */
export const socials = [
  // Canonical profile URLs only, with no share tokens or utm parameters.
  { label: "Instagram", href: "https://www.instagram.com/___sahil_rana01/" },
  { label: "GitHub", href: "https://github.com/solutionprovidersdev-ops" },
] as const;

/**
 * An unresolved placeholder is left out of `sameAs`, where a dead URL tells a
 * search engine this person is a page that does not exist.
 */
export const isPlaceholder = (href: string) => href.includes("your-handle");
export const realSocials = socials.filter((s) => !isPlaceholder(s.href));

// Warns in development so a placeholder link cannot ship unnoticed.
if (process.env.NODE_ENV === "development") {
  const unresolved = socials.filter((s) => isPlaceholder(s.href));
  if (unresolved.length > 0) {
    console.warn(
      `[site.ts] ${unresolved.length} social link(s) still point at a placeholder and will 404: ` +
        unresolved.map((s) => `${s.label} -> ${s.href}`).join(", "),
    );
  }
}

// ── Hero ────────────────────────────────────────────────────────────────────
export const hero = {
  /**
   * The page's only <h1> and the OG card headline, so it carries most of the
   * on-page SEO weight.
   */
  headline: "I build complete web products, start to finish.",
  // The first sentence anyone reads, so keep it short and free of jargon.
  subline:
    "Six years building software people actually use. Tell me what it needs to do, and I'll hand you back something live: the screens people see and the systems underneath. Mostly React and Next.js, with a lot of AI work lately.",
  primaryCta: { label: "Start a project", href: "#contact" },
  secondaryCta: { label: "See selected work", href: "#work" },
} as const;

// ── Selected work ───────────────────────────────────────────────────────────
export type Project = {
  /** The product's public name. */
  name: string;
  /** Shown as a link if set. */
  url?: string;
  /** Displayed domain, without the protocol. */
  urlLabel?: string;
  period: string;
  /** What the product is for, in plain language. */
  problem: string;
  /** The genuinely difficult engineering problem, stated plainly. */
  hardPart: { title: string; body: string };
  stack: readonly string[];
};

export const projects: readonly Project[] = [
  {
    name: "Accolade",
    url: "https://app.accolade.works",
    urlLabel: "app.accolade.works",
    period: "Since 2026",
    problem:
      "Agencies casting a commercial go through rep rosters and showreels by hand to find a director who fits. Accolade turns that into a structured brief, a scored match list, a conversation that only opens once an NDA is signed, and an award, with the whole trail recorded.",
    hardPart: {
      title: "A ranking an agency is willing to question",
      body: "Nobody acts on a list they cannot interrogate, so every match carries its score broken down by dimension: genre, location, language, whether the director shoots their own work. Hard requirements filter before anything is scored and preferences only move the rank. The budget for the production and the fee for the director are matched separately, because they are different numbers and treating them as one produces confident nonsense.",
    },
    stack: ["Next.js", "NestJS", "Gemini", "PostgreSQL", "Socket.IO", "Stripe"],
  },
  {
    name: "BetsFunder",
    url: "https://betsfunder.com",
    urlLabel: "betsfunder.com",
    period: "Since 2026",
    problem:
      "You buy a simulated account and bet real sports odds with it. Reach the profit target without breaching a loss limit and you get funded for real money. The revenue is the challenge fee rather than the betting, so the whole product rests on running that evaluation fairly and showing its working.",
    hardPart: {
      title: "Rules that decide whether someone keeps their money",
      body: "The daily loss limit measures from the day's high-water mark, not the opening balance, and resets at midnight UTC. The overall limit is a share of the round's high-water mark, so it tightens as the account grows. Hitting a limit exactly is a breach, not a near miss. Each of those has to reach the same verdict every time on odds that never stop arriving, and when one breaks the screen has to name which rule it was and when.",
    },
    // Only the first three render, so lead with what sets the product apart.
    stack: [
      "Next.js",
      "NestJS",
      "NOWPayments",
      "PostgreSQL",
      "Yoti",
      "TypeScript",
    ],
  },
  {
    name: "Piltox AI",
    url: "https://piltox.com",
    urlLabel: "piltox.com",
    period: "2026",
    problem:
      "Founders burn months and a lot of money building something before they find out whether anyone wants it. You describe the idea out loud, Piltox interrogates it rather than summarising it, and you leave with a blueprint, UI concepts and a prototype that opens in a browser. Four AI services do that between them, metered by credits.",
    hardPart: {
      title: "Changing the database under a live product",
      body: "Moving off Supabase onto self-hosted Postgres meant 210 call sites written against one query interface. Rewriting them all was the obvious plan and the wrong one, so instead there is a shim that speaks the same interface over node-postgres and let the data layer be swapped underneath. The cutover ran on a second port behind nginx with the old stack still up, so rollback was a config switch rather than a restore. No downtime, nothing lost.",
    },
    stack: [
      "Next.js",
      "PostgreSQL",
      "Claude API",
      "Drizzle",
      "ElevenLabs",
      "Gemini",
      "Razorpay",
      "Better Auth",
    ],
  },
] as const;

/**
 * Earlier work, kept short. Its job is range — Web3, AI, automation — without
 * competing with the three case studies above for attention.
 */
export const alsoBuilt = [
  {
    title: "A decentralised escrow platform",
    body: "Token transfers held in escrow by smart contracts, so two strangers can trade without trusting each other. Ethereum and BNB Chain.",
  },
  {
    title: "An AI SaaS that turns video into documentation",
    body: "Point it at a screen recording and it writes the user guide, the FAQ and the help centre articles. Next.js, Supabase and Gemini.",
  },
  {
    title: "A real estate CRM with automated lead handling",
    body: "Leads come in, get assigned to an agent and chased automatically. Next.js with n8n and the Homestack API.",
  },
] as const;

// ── Services ────────────────────────────────────────────────────────────────
/**
 * Named the way a client would describe their situation, not the way a
 * developer would describe the work. These also feed the structured data.
 */
export const services = [
  {
    title: "Build your product, end to end",
    body: "You've got an idea, or designs, and nobody to build it. I'll take it from an empty repo to launched and handle all of it. Multi-tenant setups, roles and permissions, Stripe subscriptions, the admin panel you'll actually run the business from. I own the outcome instead of waiting to be handed tickets. That's how all three products above got built.",
    keywords: [
      "full-stack development",
      "Next.js development",
      "web application development",
      "MVP development",
      "SaaS development",
      "multi-tenant application",
      "Stripe integration",
    ],
  },
  {
    title: "Put real AI features into a real product",
    body: "Not a demo that falls over. AI flows, voice, generated documents, properly wired into your auth, your storage and your billing so they hold up once paying users get near them. I've shipped this with Claude, OpenAI, Gemini and ElevenLabs.",
    keywords: [
      "AI integration",
      "Claude API development",
      "LLM product features",
    ],
  },
  {
    title: "Finish or fix something someone else started",
    body: "A half-built app, a page that takes nine seconds to load, an integration that keeps falling over. A lot of this lately is prototypes built in Lovable, Bolt, v0 or Cursor that held up fine in a demo and then met real users, often with row level security never set up on the database. I'll read the code before I quote. Then I'll tell you straight whether it's worth fixing or worth rewriting, because those are very different bills and you should know which one you're looking at.",
    keywords: [
      "project rescue",
      "performance optimisation",
      "contract developer",
      "fix Lovable app",
      "fix Bolt app",
      "Supabase RLS",
      "vibe coding cleanup",
    ],
  },
] as const;

// ── About ───────────────────────────────────────────────────────────────────
export const about = {
  paragraphs: [
    "I've been building software for six years. Most of that time I've been the one who owns the product rather than the one picking tickets off a board, which also means that when something breaks at 11pm it's my problem.",
    "I shipped three products in 2026 and built each one myself. All three are still live and I still look after them.",
    "The stuff I care about is mostly invisible when it works. Pages that load on a bad connection. Forms that don't throw away what you typed. Error messages that say something useful instead of 'something went wrong'. Screens that admit when they don't know something, rather than filling the gap with a confident default. Nobody notices any of it until it's missing.",
    "I'll tell you if I think a plan is wrong. And I'd rather cut scope than hand you something half-finished on the date we agreed.",
  ],
  stack: {
    Core: [
      "TypeScript",
      "JavaScript (ES6+)",
      "React",
      "Next.js (App Router, SSR/SSG)",
    ],
    "UI & state": [
      "Tailwind CSS",
      "shadcn/ui",
      "Redux",
      "Context API",
      "HTML5",
      "CSS3",
    ],
    "Backend & data": [
      "NestJS",
      "Node.js",
      "Express",
      "PostgreSQL",
      "Supabase",
      "MongoDB",
      "Firebase",
      "REST",
      "GraphQL",
      "WebSockets",
    ],
    "Auth & payments": ["Stripe", "Clerk", "NextAuth", "Supabase Auth"],
    AI: ["Claude API", "OpenAI API", "Gemini", "ElevenLabs", "Vercel AI SDK"],
    Deploy: ["Vercel", "Railway", "Docker", "AWS"],
    "Automation & Web3": ["n8n", "Web3 (Ethereum, BNB Chain)"],
  },
  education: "Master of Computer Applications",
} as const;

// ── FAQ ─────────────────────────────────────────────────────────────────────
/**
 * Also feeds the FAQPage structured data. Availability is stated here and in
 * `contact.availability`, so change the two together.
 */
export const faqs = [
  {
    question: "What does a project typically cost?",
    answer:
      "Most projects land somewhere between $2,000 and $8,000, depending on how much there is to build. For ongoing or open-ended work I charge $25 an hour instead. Either way you get the number before you commit to anything, and if I think your budget won't stretch to what you're describing I'll say so early rather than halfway through.",
  },
  {
    question: "How quickly can you start?",
    answer:
      "Right now, more or less. I keep room for new work, so if you message me this week we can usually get going within a few days. When that stops being true I'll change this page rather than leave you guessing.",
  },
  {
    question: "What do you need from me to get started?",
    answer:
      "Less than you probably think. A few paragraphs on what the product is meant to do and who it is for, whatever designs or notes already exist, and one person who can make decisions without going to a committee. If there is an existing codebase or an API, access to those. If you have none of it and just have the idea, that is fine too, we can work it out on a call.",
  },
  {
    question: "Can you work alongside my existing team?",
    answer:
      "Yes, and a lot of my work looks like that. I'm comfortable picking up a piece of the product and owning it while other people own theirs, reviewing other developers' code, and fitting into whatever process you already run instead of asking you to change it for me. I'd rather slot into your workflow than import mine.",
  },
  {
    question: "Who owns the code?",
    answer:
      "You do. Everything I build for you is yours once it's paid for, including the repository and anything I set up around it. I don't keep hold of your project to make myself hard to replace.",
  },
  {
    question: "Do you work with teams in other timezones?",
    answer:
      "Yes. I'm in Chandigarh on IST, which gives me a decent overlap with European afternoons and US mornings. I work remotely as standard: written updates during the week, and a call when there's actually something to talk about.",
  },
  {
    question: "What happens after the project ships?",
    answer:
      "You get the code, the docs and a handover session. I don't hold anything hostage. Plenty of people keep me on afterwards for maintenance, but that's up to you, not a condition.",
  },
] as const;

// ── Contact ─────────────────────────────────────────────────────────────────
/**
 * Footer links. No contact pitch here: `<Contact>` sits directly above.
 */
export const footer = {
  backToTop: "Back to top",
  source: {
    label: "Source on GitHub",
    href: "https://github.com/solutionprovidersdev-ops/portfolio",
  },
} as const;

export const contact = {
  heading: "Tell me what you're building.",
  body: "A couple of lines about the project and roughly when you need it is enough to start. I answer everything within a working day.",
  availability:
    "Taking on new work. I can usually start within a few days.",
} as const;

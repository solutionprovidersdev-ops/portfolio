/**
 * ─────────────────────────────────────────────────────────────────────────────
 * ALL SITE CONTENT LIVES HERE.
 * Remaining gaps are marked // TODO — there are only a few, and they are
 * listed at the end of the README.
 *
 * TWO RULES THIS FILE FOLLOWS, SO YOU CAN KEEP FOLLOWING THEM:
 *
 * 1. No employer names anywhere. The products are named, because they are
 *    publicly launched under those names and the links are the proof.
 *
 * 2. No invented numbers. Nothing here claims a "+35% faster" style metric,
 *    because none have been supplied. Every "where it stands" line below is
 *    simply what the product is. If you later have real figures — users, load
 *    times, conversion, revenue — add them, because a number beats a
 *    description. Do not make one up to fill the space: these products are
 *    live and checkable, and a client who checks and finds it hollow is lost.
 *
 * A NOTE ON SEO: a one-page portfolio realistically ranks for your name and
 * one narrow service-plus-stack phrase. The copy here is written to be
 * unmistakable about what you do, in the words a client would type — while
 * still reading like a person wrote it. Where those conflict, the human wins.
 * ─────────────────────────────────────────────────────────────────────────────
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
  /**
   * The address from your CV's contact block. Double-check you want this one
   * on a public page — it will be scraped.
   */
  email: "solution.providers.dev@gmail.com",
  location: "IN",
  locationLine:
    "Chandigarh, India. I work with teams across Europe and the US.",
  timezone: "IST (UTC+5:30)",
} as const;

/**
 * Search + social metadata.
 * title: under ~60 characters so Google does not truncate it.
 * description: ~150–160 characters, written as ad copy rather than a summary —
 *   it is what someone reads while deciding whether to click.
 */
export const seo = {
  title: "Sahil Rana · Freelance Software Developer",
  description:
    "Freelance software developer, six years in. I build complete web products start to finish, from the interface down to the database. React, Next.js, TypeScript, NestJS, Postgres.",
  /** Google ignores this tag. Kept because other tools read it; harmless. */
  keywords: [
    "freelance software developer",
    "full-stack developer for hire",
    "freelance Next.js developer",
    "React developer for hire",
    "TypeScript developer",
    "NestJS developer",
    "AI integration developer",
    "Claude API developer",
    "Sahil Rana",
  ],
} as const;

/**
 * LinkedIn is deliberately not here: it was replaced by Instagram rather than
 * sitting alongside it.
 */
export const socials = [
  // Canonical profile URL only. The share link this came from carried a
  // `gwpx` share token and `utm_source=qr`; both are stripped, because the
  // token does not belong on a public page and the utm would tag every
  // visitor arriving from this site as a QR scan in Instagram's own numbers.
  { label: "Instagram", href: "https://www.instagram.com/___sahil_rana01/" },
  { label: "GitHub", href: "https://github.com/solutionprovidersdev-ops" },
] as const;

/**
 * A link whose handle was never filled in is not a link. The old GitHub entry
 * shipped as a live 404 precisely because nothing checked, so an unresolved
 * placeholder is treated as absent everywhere: the footer, the contact block,
 * and `sameAs` (where a dead URL is an actively bad signal, since it tells a
 * search engine this person is a page that does not exist).
 */
export const isPlaceholder = (href: string) => href.includes("your-handle");
export const realSocials = socials.filter((s) => !isPlaceholder(s.href));

/*
  The placeholder links are rendered on purpose while the real handles are
  pending, so nothing in the UI flags them. This does, in development only, so
  they cannot reach production unnoticed the way the old GitHub URL did.
*/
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
   * on-page SEO weight. Names what you build and who for.
   */
  headline: "I build complete web products, start to finish.",
  subline:
    "Six years building software people actually use. I work in React, Next.js, TypeScript, NestJS and Postgres, and I handle the whole thing: the interface, the API, the database, the login, the payments. Lately a lot of AI work too.",
  primaryCta: { label: "Start a project", href: "#contact" },
  secondaryCta: { label: "See selected work", href: "#work" },
} as const;

// ── Selected work ───────────────────────────────────────────────────────────
/**
 * THE MOST IMPORTANT SECTION. Clients hire from these, not from a skills list.
 * No client or employer names — the product, what it does, what you owned.
 */
export type Project = {
  /** The product's public name. */
  name: string;
  /** Shown as a link if set. The strongest proof you have — use it. */
  url?: string;
  /** Displayed domain, without the protocol. */
  urlLabel?: string;
  period: string;
  category: string;
  title: string;
  /** What the product is for, in plain language. */
  problem: string;
  /** What you personally owned and built. */
  approach: string;
  /** What shipped. Honest and concrete, no invented metrics. */
  outcome: string;
  /**
   * Shown in the hero's status panel. Say what is actually true: if something
   * goes offline or gets handed over, change this and the outcome line
   * together, or the top of the page starts contradicting the middle of it.
   */
  status: string;
  /**
   * The genuinely difficult engineering problem, stated plainly.
   *
   * This is the part of a project page a technical reader actually judges you
   * on. Everything else says you shipped something; this says you understood
   * what was hard about it. Keep it specific to the problem, and do not claim
   * an implementation detail you cannot back up in a call.
   */
  hardPart: { title: string; body: string };
  stack: readonly string[];
  /**
   * Screenshot of the live product, in public/work. All three are cropped to
   * the same 1400x580 banner so the section keeps one rhythm; if you swap one
   * out, match that size or the rows will jump about.
   */
  image: string;
  /**
   * Describes the screenshot for anyone who cannot see it. Say what the
   * product looks like, not "screenshot of X", which a screen reader has
   * already worked out from the context.
   */
  imageAlt: string;
};

export const projects: readonly Project[] = [
  {
    name: "Piltox AI",
    url: "https://piltox.com",
    urlLabel: "piltox.com",
    period: "2026",
    category: "AI SaaS",
    title:
      "An AI platform that pressure-tests a startup idea and hands back a blueprint",
    problem:
      "Founders burn months and a lot of money building something before they find out whether anyone wants it. Piltox turns that first step into a guided session. You come out of it with a blueprint, UI mockups and a working HTML prototype.",
    approach:
      "All of it. The interface, the AI workflows, the database, the login, and a credit system for billing. Claude API runs the consultation itself, ElevenLabs does the live voice, and the whole thing sits on Next.js and Supabase.",
    outcome:
      "Live at piltox.com. Consultations, blueprints and payments are all running.",
    status: "Live",
    hardPart: {
      title: "Making a conversation produce something you can build from",
      body: "A spoken consultation wanders. The output cannot. Every session has to come out the other end as the same set of artifacts: a blueprint, UI mockups, a prototype that opens in a browser. So the work is holding a fixed structure over a conversation that has none, and then billing credits accurately against model calls whose cost is not known until after they finish.",
    },
    stack: ["Next.js", "Supabase", "Claude API", "ElevenLabs", "TypeScript"],
    image: "/work/piltox.webp",
    imageAlt:
      "The Piltox landing page, headed 'Validate your startup idea and get it build-ready, all in one place', beside a mockup of the AI consultation chat and the blueprint it produces.",
  },
  {
    name: "BetsFunder",
    url: "https://betsfunder.com",
    urlLabel: "betsfunder.com",
    period: "Since 2026",
    category: "Sports trading platform",
    title: "A skill-based sports trading platform built on live odds",
    problem:
      "Odds that never stop moving. Challenge rules that decide whether someone keeps their funded account. Checkout, referrals, all of it. And every bit has to stay readable to someone making a call in a few seconds.",
    approach:
      "Everything, from an empty repo to production. The architecture, the component system, the APIs, the database, and every screen a user touches: sign-up, live trading, challenge checkout, referrals.",
    outcome: "Live in production with real users on it. I still maintain it.",
    status: "Live",
    hardPart: {
      title: "Numbers that change while you are reading them",
      body: "Odds move constantly and money rides on them, so a stale price on screen is not a cosmetic bug. Whatever a user acts on has to be what gets recorded. On top of that the challenge rules, the ones that decide whether somebody keeps a funded account, have to reach the same verdict every time while the data behind them never stops arriving.",
    },
    stack: ["Next.js", "TypeScript", "NestJS", "PostgreSQL", "Tailwind CSS"],
    image: "/work/betsfunder.webp",
    imageAlt:
      "The BetsFunder trading dashboard on a dark navy background, with a sports sidebar, profit boost cards for NFL and NBA, and a headline about winning the draft.",
  },
  {
    name: "Accolade",
    url: "https://app.accolade.works",
    urlLabel: "app.accolade.works",
    period: "Since 2026",
    category: "AI-matched creative network",
    title:
      "A curated network that matches directors and photographers with brands",
    problem:
      "An agency briefing a shoot has to dig through hundreds of portfolios to find the two or three people who actually fit. Accolade reads the brief and does that part for them.",
    approach:
      "The whole application. Architecture, components, routing, the APIs and the database, plus the brief-matching flow, the creative profiles and the auth.",
    outcome: "Live and being used. I still maintain it.",
    status: "Live",
    hardPart: {
      title: "Turning a paragraph of brief into a shortlist",
      body: "An agency writes its brief in prose. The product has to answer it with people. That means pulling structure out of free text, matching it against creative profiles that describe their own work in wildly different language, and coming back with a list short enough that an agency will actually trust it instead of scrolling past it.",
    },
    stack: ["Next.js", "TypeScript", "NestJS", "PostgreSQL"],
    image: "/work/accolade.webp",
    imageAlt:
      "A creative's profile inside Accolade: their name and role, then a row of three portfolio projects with cover images and the client and agency credited under each.",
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
    body: "You've got an idea, or designs, and nobody to actually build the thing. I'll take it from an empty repo to launched and handle all of it. Multi-tenant setups, roles and permissions, Stripe subscriptions, the admin panel you'll actually run the business from. I own the outcome instead of waiting to be handed tickets. That's how all three products above got built.",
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
    "I've been building software for six years. Most of that time I've been the one who owns the whole thing rather than the one picking tickets off a board, which also means that when something breaks at 11pm it's my problem.",
    "I shipped three products in 2026. I built each of them front to back: the interface, the APIs, the database, the login, the billing, the AI underneath. All three are still live and I still look after them.",
    "The stuff I care about is mostly invisible when it works. Pages that load on a bad connection. Forms that don't throw away what you typed. Error messages that say something useful instead of 'something went wrong'. Nobody notices any of it until it's missing.",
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
    Also: [
      "Git",
      "n8n",
      "Web3 (Ethereum, BNB Chain)",
      "Performance",
      "SEO",
      "Accessibility",
    ],
  },
  education: "Master of Computer Applications",
} as const;

// ── FAQ ─────────────────────────────────────────────────────────────────────
/**
 * Earns FAQPage structured data, and answers the questions that quietly stop
 * people from emailing.
 *
 * The rates and availability below are the ones you gave me. Keep them true.
 * The "start right now" answer is now the only place the site makes a claim
 * about your availability, so that is the one to change when you get busy.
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
    question: "What does 'end to end' actually mean here?",
    answer:
      "It means I build the whole thing instead of one layer of it and then a handover. Interface, APIs, database, login, billing, deployment. All three products above are mine front to back, which is why I can tell you what a change will cost instead of guessing at somebody else's half. If something needs a real specialist, heavy infrastructure or serious data work, I'll say so rather than learn it on your budget.",
  },
  {
    question: "Can you work with an existing codebase?",
    answer:
      "That's often exactly why people call. I'll read the code before I quote. Then I'll tell you honestly whether it's worth repairing or worth replacing, because those are very different bills and you should know which one you're facing.",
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
/** Footer sign-off. No contact pitch here: `<Contact>` sits directly above. */
export const footer = {
  backToTop: "Back to top",
  builtWith: "Built with Next.js",
} as const;

export const contact = {
  heading: "Tell me what you're building.",
  body: "A couple of lines about the project and roughly when you need it is enough to start. I answer everything within a working day.",
  note: "Prefer email? Just write to me, I don't mind either way.",
} as const;

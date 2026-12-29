"use client";

import { useEffect, useState } from "react";
import { site } from "@/content/site";
import { MobileMenu } from "./MobileMenu";
import { Arrow } from "./Arrow";

const LINKS = [
  { id: "work", label: "Work" },
  { id: "stack", label: "Stack" },
  { id: "services", label: "Services" },
  { id: "faq", label: "FAQ" },
] as const;

export function Nav() {
  const [active, setActive] = useState<string>("");
  const [scrolled, setScrolled] = useState(false);

  /*
    Passive listener, and state is only touched when the boolean actually
    flips — otherwise every scroll frame would re-render the whole header.
  */
  useEffect(() => {
    const onScroll = () => {
      const past = window.scrollY > 8;
      setScrolled((wasPast) => (wasPast === past ? wasPast : past));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /*
    Scroll-spy. One observer over all the sections rather than a scroll
    listener doing getBoundingClientRect on every frame.

    The rootMargin pins the "active line" near the top third of the viewport:
    without it, a tall section is considered visible long after the next one
    has arrived, and the pill lags behind what you are actually reading.
  */
  useEffect(() => {
    const sections = LINKS.map((l) => document.getElementById(l.id)).filter(
      (el): el is HTMLElement => el !== null,
    );
    if (sections.length === 0) return;

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-18% 0px -68% 0px", threshold: 0 },
    );

    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 border-b-2 transition-[background-color,border-color] duration-300 ${
        scrolled
          ? "border-ink bg-paper-2/95 backdrop-blur-sm"
          : "border-transparent bg-transparent"
      }`}
    >
      <div className="flex h-20 items-center justify-between gap-6 px-5 sm:px-8 lg:px-16">
        <a href="#top" className="flex items-baseline">
          <span className="font-display text-xl leading-none font-bold tracking-tight uppercase sm:text-[1.625rem]">
            {site.name.split(" ")[1] ?? site.name}
          </span>
        </a>

        <nav
          aria-label="Sections"
          className="hidden items-center gap-1 md:flex"
        >
          {LINKS.map((link) => {
            const isActive = active === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                aria-current={isActive ? "true" : undefined}
                className={`nav-link rounded-full px-3.5 py-1.5 text-[0.75rem] font-bold tracking-[0.1em] uppercase ${
                  isActive
                    ? "bg-accent border-ink text-ink border-2"
                    : "text-ink-2 hover:text-ink border-2 border-transparent"
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <a href="#contact" className="pill pill-solid hidden sm:inline-flex">
            Say hello
            <Arrow />
          </a>
          <MobileMenu
            links={[
              ...LINKS.map((l) => ({ label: l.label, href: `#${l.id}` })),
              { label: "Say hello", href: "#contact" },
            ]}
          />
        </div>
      </div>
    </header>
  );
}

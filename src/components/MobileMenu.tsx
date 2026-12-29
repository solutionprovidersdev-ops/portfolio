"use client";

import { useEffect, useId, useRef, useState } from "react";

type Link = { label: string; href: string };

/**
 * The small-screen navigation.
 *
 * Below 640px the bar cannot hold the name, three section links, the theme
 * toggle and the contact button without everything getting cramped, so the
 * links and the contact button move in here. The toggle stays out in the bar,
 * because changing the theme should not require opening a menu first.
 */
export function MobileMenu({ links }: { links: readonly Link[] }) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    function onKey(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setOpen(false);
      // Send focus back to the button that opened it, or a keyboard user is
      // dumped at the top of the document with no idea where they are.
      buttonRef.current?.focus();
    }

    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    /**
     * Close on the way up to desktop. Without this the panel is still "open"
     * behind the breakpoint, so aria-expanded lies about a menu that is no
     * longer on screen, and it reappears when the window shrinks again.
     */
    const wide = window.matchMedia("(min-width: 640px)");
    function onChange() {
      if (wide.matches) setOpen(false);
    }
    wide.addEventListener("change", onChange);
    return () => wide.removeEventListener("change", onChange);
  }, []);

  return (
    <div className="sm:hidden">
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={open ? "Close menu" : "Open menu"}
        className="text-ink -mr-2.5 inline-flex size-11 items-center justify-center"
      >
        <span aria-hidden="true" className="relative block h-3 w-5">
          <span
            className={`bg-ink absolute left-0 block h-px w-5 transition-transform duration-200 ${
              open ? "top-1.5 rotate-45" : "top-0"
            }`}
          />
          <span
            className={`bg-ink absolute left-0 block h-px w-5 transition-transform duration-200 ${
              open ? "top-1.5 -rotate-45" : "top-3"
            }`}
          />
        </span>
      </button>

      <div
        id={panelId}
        className={`bg-paper border-line absolute inset-x-0 top-full border-b transition duration-200 ${
          open
            ? "visible translate-y-0 opacity-100"
            : "invisible -translate-y-1 opacity-0"
        }`}
      >
        <ul className="divide-line divide-y px-6 py-2">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => setOpen(false)}
                className="t-serif text-ink block py-4 text-xl"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="px-6 pt-1 pb-6">
          {/*
            "Say hello" is what the header button, the contact heading and the
            hero CTA all say; this was a third phrasing for the same action.
            Styled as the site's primary button rather than a dark rectangle,
            so the one CTA a phone user can see looks like the CTA everywhere
            else. Full width here because it is the end of a menu, not a pill
            sitting in a row.
          */}
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="border-ink bg-accent text-ink flex min-h-12 items-center justify-center rounded-full border-2 px-4 text-center text-[0.8125rem] font-bold tracking-[0.06em] uppercase"
          >
            Say hello
          </a>
        </div>
      </div>
    </div>
  );
}

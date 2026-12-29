"use client";

import { useEffect, useRef, type ElementType, type ReactNode } from "react";

/**
 * The page's one piece of motion: blocks arrive drained of colour and resolve
 * as they enter the viewport.
 *
 * Deliberately an IntersectionObserver and two data attributes rather than a
 * motion library. This page animates a single CSS property on a handful of
 * elements; shipping a ~34kB animation runtime for that would cost more than
 * the effect is worth, and `filter` transitions are composited anyway.
 *
 * The element renders WITHOUT the pending attribute on the server, so the
 * no-JS and pre-hydration state is the finished one. Nothing can get stuck
 * greyed out if the observer never runs.
 */
export function Reveal({
  children,
  as: Tag = "div",
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  as?: ElementType;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Respect the OS setting here too: without this the element would still
    // flash through the pending state before the CSS guard caught up.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    el.dataset.reveal = "pending";
    el.style.transitionDelay = `${delay}ms`;

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          el.dataset.reveal = "shown";
          io.unobserve(el); // Once only: re-animating on the way back up reads as a glitch.
        }
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.08 },
    );

    io.observe(el);
    return () => io.disconnect();
  }, [delay]);

  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}

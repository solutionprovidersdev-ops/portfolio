"use client";

import { useEffect } from "react";

/**
 * Handles every in-page anchor click so the URL never picks up a #hash.
 *
 * The links keep their real href values, so they still work without
 * JavaScript, still show a sensible target in the status bar, and are still
 * announced correctly by screen readers. This just takes over the scrolling
 * and skips the history entry.
 *
 * Keeping the hash out of the URL also removes a whole class of bug: a hash
 * that sticks around after one nav click used to make later reloads behave
 * differently from the first one.
 */
export function SmoothScroll() {
  useEffect(() => {
    function onClick(event: MouseEvent) {
      // Leave modified clicks alone: they mean "open this somewhere else".
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const link = (event.target as Element | null)?.closest?.<HTMLAnchorElement>(
        'a[href^="#"]',
      );
      if (!link) return;

      const href = link.getAttribute("href");
      if (!href || href.length < 2) return;

      let target: Element | null = null;
      try {
        target = document.querySelector(href);
      } catch {
        return;
      }
      if (!target) return;

      event.preventDefault();

      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      target.scrollIntoView({
        behavior: reduceMotion ? "auto" : "smooth",
        block: "start",
      });

      /**
       * Move focus to the section as well. Without this, a keyboard or screen
       * reader user activates the link and the page scrolls, but their focus
       * is still up in the nav, so the next Tab takes them somewhere
       * unrelated. The temporary tabindex is removed again on blur so it does
       * not linger in the tab order.
       */
      const hadTabIndex = target.hasAttribute("tabindex");
      if (!hadTabIndex) target.setAttribute("tabindex", "-1");
      (target as HTMLElement).focus({ preventScroll: true });
      if (!hadTabIndex) {
        target.addEventListener(
          "blur",
          () => target?.removeAttribute("tabindex"),
          { once: true },
        );
      }
    }

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
}

import { footer, site } from "@/content/site";

/**
 * Evaluated once at module scope (build time), not during render.
 * Cache Components treats a current-time read inside a component as runtime
 * data and refuses to prerender it — this keeps the footer fully static.
 */
const year = new Date().getFullYear();

/**
 * Deliberately thin, and thinner than it was twice over.
 *
 * An email CTA lived here briefly, and so did the Instagram and GitHub pills.
 * Both repeated `<Contact>`, which sits immediately above: the social links
 * were only 421px from the identical pair in its "Elsewhere" block, close
 * enough that both were on screen at once. There they are labelled and sit
 * beside the email, which is where someone deciding how to make contact is
 * actually looking. Here they were decoration.
 *
 * A RANA wordmark and a dashed rule went the same way. The name is already
 * the largest thing on the page, set across two lines in the hero, and the
 * copyright line below repeats it in full; a third setting of it under a
 * divider was ceremony around three small pieces of text.
 *
 * What is left is one row: whose site this is, a way back up, and what it was
 * built with. The footer's job is to end the document, not to pitch again.
 */
export function Footer() {
  return (
    <footer className="border-ink border-t">
      <div className="px-5 py-10 sm:px-8 sm:py-12 lg:px-16">
        {/*
            The links carry -my-1.5 py-1.5: the padding adds 12px to the tap
            area and the negative margin takes the same 12px back out of the
            layout, so the footer looks identical and the target grows. As
            plain text they were 17px tall, under the 24px WCAG 2.5.8 AA
            minimum and well under the 44px Apple and Google both ask for,
            and sat only 12px apart. Everything else on the page was already
            48px or more.
          */}
        <div className="t-label flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <span>
            © {year} {site.name}
          </span>
          {/*
            Scrolls to <main> rather than offset 0: SmoothScroll intercepts it,
            so no #hash lands in the URL, and focus moves to the target instead
            of being left down here at the bottom of the document.
          */}
          <a
            href="#main"
            className="hover:text-ink -my-3 inline-flex min-h-11 items-center gap-1.5 py-3 transition-colors sm:-my-1.5 sm:min-h-0 sm:py-1.5"
          >
            {footer.backToTop}
            <span aria-hidden="true">&uarr;</span>
          </a>
          <a
            href={footer.source.href}
            target="_blank"
            rel="noreferrer noopener"
            className="hover:text-ink -my-3 inline-flex min-h-11 items-center py-3 transition-colors sm:-my-1.5 sm:min-h-0 sm:py-1.5"
          >
            {footer.source.label}
          </a>
        </div>
      </div>
    </footer>
  );
}

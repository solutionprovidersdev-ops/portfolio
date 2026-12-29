import { footer, site, socials } from "@/content/site";

/**
 * Evaluated once at module scope (build time), not during render.
 * Cache Components treats a current-time read inside a component as runtime
 * data and refuses to prerender it — this keeps the footer fully static.
 */
const year = new Date().getFullYear();

/**
 * Deliberately thin. An email CTA lived here briefly, but `<Contact>` sits
 * immediately above with the same address and a form, so it restated the
 * previous section rather than adding to it. The footer's job here is to close
 * the page, not to pitch again.
 */
export function Footer() {
  return (
    <footer className="border-ink border-t">
      <div className="px-5 py-10 sm:px-8 sm:py-12 lg:px-16">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <span className="font-display text-xl leading-none font-bold tracking-tight uppercase">
            {site.name.split(" ")[1] ?? site.name}
          </span>

          {socials.length > 0 && (
            <nav aria-label="Elsewhere" className="flex flex-wrap gap-2">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="pill pill-ghost"
                >
                  {social.label}
                </a>
              ))}
            </nav>
          )}
        </div>

        <hr className="rule-dash my-7" />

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
            className="hover:text-ink inline-flex items-center gap-1.5 transition-colors"
          >
            {footer.backToTop}
            <span aria-hidden="true">&uarr;</span>
          </a>
          <span>{footer.builtWith}</span>
        </div>
      </div>
    </footer>
  );
}

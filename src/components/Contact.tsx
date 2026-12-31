import { contact, site, socials } from "@/content/site";
import { ContactForm } from "./ContactForm";
import { Reveal } from "./Reveal";
import { SectionHead } from "./SectionHead";

export function Contact() {
  return (
    <section id="contact" className="px-5 py-20 sm:px-8 lg:px-16 sm:py-28">
      <SectionHead index="06" title="Say hello" meta="// Contact" />

      <div className="mt-10 grid gap-x-12 gap-y-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,44rem)]">
        <Reveal>
          <div>
            <p className="t-body mb-8 max-w-[46ch] !text-[1.0625rem]">
              {contact.body}
            </p>

            <dl className="space-y-6">
              <div>
                <dt className="t-label mb-2">Email</dt>
                <dd>
                  <a
                    href={`mailto:${site.email}`}
                    className="decoration-accent-deep hover:text-accent-deep -my-2.5 inline-flex min-h-11 items-center py-2.5 text-[0.9375rem] break-all underline underline-offset-4 transition-colors sm:-my-1 sm:min-h-0 sm:py-1"
                  >
                    {site.email}
                  </a>
                </dd>
              </div>
              {socials.length > 0 && (
                <div>
                  <dt className="t-label mb-2">Elsewhere</dt>
                  <dd className="flex flex-wrap gap-2">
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
                  </dd>
                </div>
              )}
              <div>
                <dt className="t-label mb-2">Availability</dt>
                <dd className="flex items-center gap-2.5 text-[0.8125rem]">
                  <span className="dot-live" aria-hidden="true" />
                  {contact.availability}
                </dd>
              </div>
            </dl>
          </div>
        </Reveal>

        <Reveal delay={90}>
          <div className="border-ink bg-paper-2 rounded-2xl border-2 p-6 sm:p-8">
            <p className="t-label mb-6">Project brief</p>
            <ContactForm />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

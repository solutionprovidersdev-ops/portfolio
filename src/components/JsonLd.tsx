import { about, faqs, realSocials, seo, services, site } from "@/content/site";

/**
 * Structured data — three graphs that do distinct jobs:
 *
 *  Person            so a search for your name returns *you*, with your links,
 *                    rather than an anonymous page. This is the one that pays
 *                    off most, because referral-then-google is how most
 *                    freelance leads actually arrive.
 *  ProfessionalService  states what you sell and where, which is what a
 *                    "freelance Next.js developer" style query is looking for.
 *  FAQPage           makes the FAQ answers eligible to appear directly in
 *                    results. Google shows these at its own discretion.
 *
 * All of it is generated from site.ts, so it cannot drift from the visible
 * page — which also matters, because marking up claims the page does not make
 * is exactly what earns a structured-data penalty.
 */
export function JsonLd() {
  const personId = `${site.url}/#person`;

  const graph = [
    {
      "@type": "Person",
      "@id": personId,
      name: site.name,
      url: site.url,
      jobTitle: site.role,
      email: `mailto:${site.email}`,
      description: seo.description,
      knowsAbout: Object.values(about.stack).flat(),
      ...(realSocials.length > 0 && {
        sameAs: realSocials.map((s) => s.href),
      }),
      address: {
        "@type": "PostalAddress",
        addressLocality: "Chandigarh",
        addressCountry: site.location,
      },
    },
    {
      "@type": "ProfessionalService",
      "@id": `${site.url}/#service`,
      name: `${site.name} · ${site.role}`,
      url: site.url,
      description: seo.description,
      provider: { "@id": personId },
      areaServed: "Worldwide",
      serviceType: services.flatMap((s) => s.keywords),
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Development services",
        itemListElement: services.map((service) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: service.title,
            description: service.body,
          },
        })),
      },
    },
    {
      "@type": "FAQPage",
      "@id": `${site.url}/#faq`,
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: faq.answer },
      })),
    },
  ];

  return (
    <script
      type="application/ld+json"
      // Content comes from site.ts — ours, not user input.
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": graph,
        }),
      }}
    />
  );
}

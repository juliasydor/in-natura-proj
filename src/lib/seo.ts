import type { Metadata } from "next";
import { site } from "@/content/site";

/** Só o valor exato "true" libera os buscadores: sem a variável, é uma prévia. */
export const isIndexable = (value?: string) => value === "true";

export const indexable = isIndexable(process.env.NEXT_PUBLIC_SITE_INDEXABLE);

export function indexing(open: boolean): Metadata {
  if (!open) return { robots: { index: false, follow: false } };
  return { robots: { index: true, follow: true }, alternates: { canonical: "/" } };
}

export function organizationJsonLd() {
  const { address } = site;
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: site.name,
    description: site.description,
    url: site.url,
    logo: `${site.url}/images/brand/logo.png`,
    image: `${site.url}/images/terreno-poster.webp`,
    email: site.email,
    telephone: site.phone.href.replace("tel:", ""),
    foundingDate: String(site.foundingYear),
    areaServed: "BR",
    address: {
      "@type": "PostalAddress",
      streetAddress: address.street,
      addressLocality: address.city,
      addressRegion: address.state,
      postalCode: address.zip,
      addressCountry: "BR",
    },
    sameAs: site.social.map((entry) => entry.url),
  };
}

/** O `<` escapado impede que um texto feche a tag `<script>`. */
export const jsonLdScript = (data: object) => JSON.stringify(data).replace(/</g, "\\u003c");

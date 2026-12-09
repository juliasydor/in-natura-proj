import { describe, expect, it } from "vitest";
import { site } from "@/content/site";
import { indexing, isIndexable, jsonLdScript, organizationJsonLd } from "./seo";

describe("isIndexable", () => {
  it("só indexa com o valor exato true", () => {
    expect([undefined, "", "false", "1", "TRUE", "true"].map(isIndexable)).toEqual([
      false,
      false,
      false,
      false,
      false,
      true,
    ]);
  });
});

describe("indexing", () => {
  it("na prévia, bloqueia os buscadores e não declara canonical", () => {
    expect(indexing(false)).toEqual({ robots: { index: false, follow: false } });
  });

  it("em produção, libera e aponta o canonical", () => {
    expect(indexing(true)).toEqual({
      robots: { index: true, follow: true },
      alternates: { canonical: "/" },
    });
  });
});

describe("organizationJsonLd", () => {
  it("descreve a empresa com os dados oficiais", () => {
    expect(organizationJsonLd()).toMatchObject({
      "@context": "https://schema.org",
      name: site.name,
      url: site.url,
      email: site.email,
      foundingDate: "2009",
      address: { addressLocality: "Curitiba", addressRegion: "PR", postalCode: "80010-130" },
      sameAs: site.social.map((entry) => entry.url),
    });
  });

  it("não deixa o texto fechar a tag script", () => {
    expect(jsonLdScript({ name: "</script><b>" })).not.toContain("<");
    expect(JSON.parse(jsonLdScript({ name: "</script>" }))).toEqual({ name: "</script>" });
  });
});

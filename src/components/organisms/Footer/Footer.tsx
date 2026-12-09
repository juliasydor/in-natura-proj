import { Container } from "@/components/atoms/Container";
import { LogoMark } from "@/components/atoms/LogoMark";
import { StrataEdge } from "@/components/atoms/StrataEdge";
import { NavLinks } from "@/components/molecules/NavLinks";
import { SocialLinks } from "@/components/molecules/SocialLinks";
import { site } from "@/content/site";

export function Footer() {
  const { address } = site;
  return (
    <footer className="bg-surface text-green-900">
      <StrataEdge className="-mb-px" />
      <div className="bg-green-900 pt-10 pb-28 text-white [--focus-ring:var(--color-orange-500)]">
        <Container>
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr]">
            <div className="flex items-start gap-4">
              <LogoMark className="size-16 shrink-0" />
              <p className="max-w-[16ch] font-display text-2xl leading-[1.1] font-medium tracking-[-0.02em]">
                {site.name}
              </p>
            </div>
            <nav aria-label="Rodapé">
              <NavLinks
                className="grid grid-cols-2 gap-x-6"
                linkClassName="text-white/85 hover:text-white"
              />
            </nav>
            <address className="not-italic text-white/85">
              <p>
                {address.street}
                <br />
                {address.district}, {address.city}–{address.state}, {address.zip}
              </p>
              <p className="mt-3 flex flex-col items-start">
                <a
                  className="inline-flex min-h-11 items-center hover:text-white"
                  href={site.phone.href}
                >
                  {site.phone.label}
                </a>
                <a
                  className="inline-flex min-h-11 items-center hover:text-white"
                  href={`mailto:${site.email}`}
                >
                  {site.email}
                </a>
              </p>
            </address>
          </div>
          <div className="mt-10 flex flex-col gap-3 border-t border-white/20 pt-6 text-labelall text-white/75 sm:flex-row sm:items-center sm:justify-between">
            <p>© In Natura Soluções Ambientais</p>
            <SocialLinks linkClassName="text-white/85 hover:text-white" />
            <p className="font-mono text-label">{site.coordinates}</p>
          </div>
        </Container>
      </div>
    </footer>
  );
}

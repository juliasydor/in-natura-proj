import { Container } from "@/components/atoms/Container";
import { ContactForm } from "@/components/molecules/ContactForm";
import { ContactItem } from "@/components/molecules/ContactItem";
import { MapCard } from "@/components/molecules/MapCard";
import { SectionHeader } from "@/components/molecules/SectionHeader";
import { SocialLinks } from "@/components/molecules/SocialLinks";
import { headings } from "@/content/home";
import { site } from "@/content/site";
import { whatsappLink } from "@/lib/whatsapp";

export function ContactSection() {
  const { address } = site;
  return (
    <section
      id="contato"
      aria-labelledby="contato-titulo"
      className="bg-surface pt-20 pb-24 sm:pt-28 sm:pb-32"
    >
      <Container>
        <SectionHeader id="contato-titulo" {...headings.contact} />
        <div className="mt-10 grid gap-14 sm:mt-14 lg:grid-cols-[1.4fr_1fr] lg:gap-20">
          <ContactForm />
          <div className="flex flex-col gap-8">
            <dl className="border-b border-line">
              <ContactItem label="WhatsApp" href={whatsappLink()} external>
                Chamar no WhatsApp
              </ContactItem>
              <ContactItem label="Telefone" href={site.phone.href}>
                {site.phone.label}
              </ContactItem>
              <ContactItem label="E-mail" href={`mailto:${site.email}`}>
                {site.email}
              </ContactItem>
              <ContactItem label="Endereço">
                {address.street}
                <br />
                {address.district}, {address.city}–{address.state}, {address.zip}
              </ContactItem>
            </dl>
            <MapCard />
            <SocialLinks linkClassName="font-display font-medium text-green-700" />
          </div>
        </div>
      </Container>
    </section>
  );
}

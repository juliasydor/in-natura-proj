import { Container } from "@/components/atoms/Container";
import { Heading } from "@/components/atoms/Heading";
import { Marquee } from "@/components/atoms/Marquee";
import { Wordmark } from "@/components/atoms/Wordmark";
import { clients } from "@/content/clients";
import { headings } from "@/content/home";

const half = Math.ceil(clients.length / 2);
const rows = [clients.slice(0, half), clients.slice(half)];

export function ClientsMarquee() {
  return (
    <section id="clientes" aria-labelledby="clientes-titulo" className="py-20 sm:py-28">
      <Container>
        <Heading id="clientes-titulo" size="lg">
          {headings.clients.title}
        </Heading>
      </Container>
      <div className="mt-10 flex flex-col gap-9 sm:gap-12">
        {rows.map((row, index) => (
          <Marquee
            key={row[0].name}
            label={`Clientes e parceiros, lista ${index + 1} de ${rows.length}`}
            duration={48}
            copies={4}
            reverse={index % 2 === 1}
          >
            {row.map((client) => (
              <li key={client.name} className="px-7 sm:px-12">
                <Wordmark {...client} />
              </li>
            ))}
          </Marquee>
        ))}
      </div>
    </section>
  );
}

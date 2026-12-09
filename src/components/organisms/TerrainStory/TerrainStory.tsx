import { Button } from "@/components/atoms/Button";
import { Container } from "@/components/atoms/Container";
import { Eyebrow } from "@/components/atoms/Eyebrow";
import { Heading } from "@/components/atoms/Heading";
import { Text } from "@/components/atoms/Text";
import { ChapterPanel } from "@/components/molecules/ChapterPanel";
import { StoryFrame } from "@/components/organisms/StoryFrame";
import { hero, story } from "@/content/home";
import { segments } from "@/content/segments";

/** Abertura, quatro segmentos e fecho. `data-story-step` guia a linha do tempo da cena 3D. */
export function TerrainStory() {
  return (
    <StoryFrame>
      <section
        id="inicio"
        data-story-step="intro"
        aria-labelledby="inicio-titulo"
        className="lg:group-data-[mode=3d]/story:min-h-[135svh]"
      >
        <Container className="flex flex-col justify-center pt-6 pb-16 max-lg:group-data-[mode=3d]/story:pt-[calc(48svh+1rem)] lg:min-h-svh lg:pt-24">
          <div data-story-panel className="lg:w-[46%]">
            <Eyebrow>{hero.eyebrow}</Eyebrow>
            <Heading as="h1" size="hero" id="inicio-titulo" className="mt-4">
              {hero.title}
            </Heading>
            <Text size="lg" className="mt-6 max-w-[46ch]">
              {hero.text}
            </Text>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Button variant="quote" size="lg" href="#simulador">
                Simular meu orçamento
              </Button>
              <Button variant="outline" size="lg" href="#segmentos">
                Ver segmentos
              </Button>
            </div>
          </div>
        </Container>
      </section>

      <section
        id="segmentos"
        aria-labelledby="segmentos-titulo"
        // A âncora para com o primeiro capítulo já na linha de leitura da cena.
        className="max-lg:group-data-[mode=3d]/story:scroll-mt-[calc(50svh-9.5rem)] lg:group-data-[mode=3d]/story:-scroll-mt-[calc(15svh+5.5rem)]"
      >
        <Container className="group-data-[mode=static]/story:py-16">
          <h2
            id="segmentos-titulo"
            className="font-display font-semibold text-green-900 group-data-[mode=3d]/story:sr-only group-data-[mode=static]/story:mb-12 group-data-[mode=static]/story:text-title"
          >
            {story.title}
          </h2>
          <div className="group-data-[mode=static]/story:grid group-data-[mode=static]/story:gap-x-16 group-data-[mode=static]/story:gap-y-20 group-data-[mode=static]/story:lg:grid-cols-2">
            {segments.map((segment, index) => (
              <article
                key={segment.id}
                data-story-step={segment.id}
                className="group-data-[mode=3d]/story:flex group-data-[mode=3d]/story:min-h-[100svh] group-data-[mode=3d]/story:items-center group-data-[mode=3d]/story:py-16 lg:group-data-[mode=3d]/story:min-h-[130svh] lg:group-data-[mode=3d]/story:py-28"
              >
                <div data-story-panel className="lg:group-data-[mode=3d]/story:w-[40%]">
                  <ChapterPanel segment={segment} index={index} total={segments.length} />
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <div data-story-step="final">
        <Container className="flex flex-col justify-center pb-20 lg:group-data-[mode=3d]/story:min-h-svh">
          <div data-story-panel className="lg:w-[42%]">
            <Heading as="h3" size="lg">
              {story.closingTitle}
            </Heading>
            <Text size="lg" className="mt-4 max-w-[42ch]">
              {story.closingText}
            </Text>
            <Button variant="quote" size="lg" href="#simulador" className="mt-7">
              Simular orçamento
            </Button>
          </div>
        </Container>
      </div>
    </StoryFrame>
  );
}

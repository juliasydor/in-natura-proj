import { Button } from "@/components/atoms/Button";
import { Container } from "@/components/atoms/Container";
import { Eyebrow } from "@/components/atoms/Eyebrow";
import { Heading } from "@/components/atoms/Heading";
import { Text } from "@/components/atoms/Text";
import { ChapterPanel } from "@/components/molecules/ChapterPanel";
import { HeroMosaic } from "@/components/molecules/HeroMosaic";
import { SegmentPicker } from "@/components/organisms/SegmentPicker";
import { StoryFrame } from "@/components/organisms/StoryFrame";
import { hero, story } from "@/content/home";
import { segments } from "@/content/segments";

/**
 * Abertura, quatro segmentos e fecho. No desktop, `data-story-step` guia a linha do tempo da
 * cena 3D; no celular e no tablet entram o mosaico e o seletor de segmentos.
 */
export function TerrainStory() {
  return (
    <StoryFrame>
      <section
        id="inicio"
        data-story-step="intro"
        aria-labelledby="inicio-titulo"
        className="lg:group-data-[mode=3d]/story:min-h-[115svh]"
      >
        <Container className="grid gap-8 pt-21 pb-4 sm:max-lg:grid-cols-2 sm:max-lg:items-center sm:max-lg:gap-10 sm:max-lg:pt-28 lg:flex lg:min-h-svh lg:flex-col lg:justify-center lg:pt-24 lg:pb-16">
          <HeroMosaic className="sm:max-lg:order-last lg:hidden" />
          <div data-story-panel className="lg:w-[47%]">
            <Eyebrow>{hero.eyebrow}</Eyebrow>
            <Heading as="h1" size="hero" id="inicio-titulo" className="mt-4">
              {hero.title}
            </Heading>
            <Text size="lg" className="mt-6 max-w-[46ch]">
              {hero.text}
            </Text>
            {/* No celular os botões não vão até a borda: ali flutua o do WhatsApp. */}
            <div className="mt-8 flex flex-col items-start gap-3 sm:flex-row sm:flex-wrap">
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
        className="lg:group-data-[mode=3d]/story:-scroll-mt-[5.5rem]"
      >
        <Container className="pt-16 lg:pt-0 lg:group-data-[mode=static]/story:py-16">
          <h2
            id="segmentos-titulo"
            className="font-display text-title font-semibold text-green-900 lg:group-data-[mode=3d]/story:sr-only"
          >
            {story.title}
          </h2>
          <Text size="lg" className="mt-3 lg:hidden">
            {story.pickerHint}
          </Text>
          <SegmentPicker labelledBy="segmentos-titulo" className="mt-7 lg:hidden" />
          <div className="max-lg:hidden lg:group-data-[mode=static]/story:mt-12 lg:group-data-[mode=static]/story:grid lg:group-data-[mode=static]/story:grid-cols-2 lg:group-data-[mode=static]/story:gap-x-16 lg:group-data-[mode=static]/story:gap-y-20">
            {segments.map((segment, index) => (
              <article
                key={segment.id}
                data-story-step={segment.id}
                className="group-data-[mode=3d]/story:flex group-data-[mode=3d]/story:min-h-[115svh] group-data-[mode=3d]/story:items-center group-data-[mode=3d]/story:py-24"
              >
                <div data-story-panel className="group-data-[mode=3d]/story:w-[47%]">
                  <ChapterPanel segment={segment} position={{ index, total: segments.length }} />
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <div data-story-step="final" className="max-lg:hidden">
        <Container className="flex flex-col justify-center pb-20 group-data-[mode=3d]/story:min-h-svh">
          <div data-story-panel className="w-[47%]">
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

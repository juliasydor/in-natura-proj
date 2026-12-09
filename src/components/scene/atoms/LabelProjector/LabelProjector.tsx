import { useFrame } from "@react-three/fiber";
import { useRef, type RefObject } from "react";
import { Vector3 } from "three";
import { HEADER } from "@/components/scene/lib/camera";
import type { LabelSpec } from "@/components/scene/lib/labels";
import { storyProgress } from "@/lib/story";

type Props = {
  labels: LabelSpec[];
  elements: RefObject<(HTMLDivElement | null)[]>;
  /** Palco baixo do celular: hastes curtas, para as etiquetas caberem abaixo do menu. */
  compact: boolean;
};

type Placed = { left: number; right: number; top: number; bottom: number };

const STEM = { compact: 10, wide: 30 };
const PILL = 34;
const GAP = 5;
const MAX_STEM = 150;
/** Segundos que a etiqueta ainda acompanha o terreno enquanto se apaga. */
const FADE = 0.6;
const point = new Vector3();

const collides = (a: Placed, b: Placed) =>
  a.left < b.right + GAP &&
  a.right > b.left - GAP &&
  a.top < b.bottom + GAP &&
  a.bottom > b.top - GAP;

/** Leva cada etiqueta ao seu ponto do terreno e sobe as que se sobreporiam. */
export function LabelProjector({ labels, elements, compact }: Props) {
  const stems = useRef<number[]>([]);
  const widths = useRef<number[]>([]);
  const fading = useRef<number[]>([]);

  useFrame(({ camera, size }, delta) => {
    const t = storyProgress.current;
    const placed: Placed[] = [];

    const visible = labels
      .map((label, index) => {
        const element = elements.current[index];
        const on = (t > label.from && t < label.to) || (label.inOverview && t > 0.965);
        if (element && element.dataset.visible !== String(on)) element.dataset.visible = String(on);
        fading.current[index] = on ? FADE : (fading.current[index] ?? 0) - delta;
        point.set(...label.anchor).project(camera);
        return {
          index,
          element,
          on,
          x: ((point.x + 1) / 2) * size.width,
          y: ((1 - point.y) / 2) * size.height,
        };
      })
      .filter((entry) => entry.element && fading.current[entry.index] > 0)
      // De baixo para cima: quem está atrás é que sobe.
      .sort((a, b) => b.y - a.y);

    for (const { index, element, on, x, y } of visible) {
      element!.style.translate = `${x}px ${y}px`;
      if (!on) continue;
      const width = (widths.current[index] ??= element!.firstElementChild!.clientWidth);
      const at = (stem: number): Placed => ({
        left: x - width / 2,
        right: x + width / 2,
        bottom: y - stem,
        top: y - stem - PILL,
      });
      let goal = compact ? STEM.compact : STEM.wide;
      while (goal < MAX_STEM && placed.some((other) => collides(at(goal), other))) goal += 6;
      // Sem espaço abaixo do menu, melhor sumir do que aparecer cortada.
      if (at(goal).top < HEADER) {
        element!.dataset.visible = "false";
        continue;
      }
      placed.push(at(goal));
      const current = stems.current[index] ?? goal;
      stems.current[index] = current + (goal - current) * 0.15;
      element!.style.setProperty("--stem", `${stems.current[index].toFixed(1)}px`);
    }
  });

  return null;
}

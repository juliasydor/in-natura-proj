import { segments } from "@/content/segments";
import type { SegmentId } from "@/content/types";

type Anchor = [number, number, number];

export type LabelSpec = {
  id: string;
  text: string;
  anchor: Anchor;
  /** Trecho da linha do tempo em que aparece. */
  from: number;
  to: number;
  highlight: boolean;
  /** Volta no fecho, com o terreno inteiro à vista. */
  inOverview: boolean;
};

/** Onde cada texto de `sceneLabels` se prende, na mesma ordem. */
const placement: Record<SegmentId, { from: number; to: number; anchors: Anchor[] }> = {
  infraestrutura: {
    from: 0.2,
    to: 0.335,
    anchors: [
      [5.2, 1.2, 2.2],
      [0.6, -0.25, 0.2],
      [6, 0.3, 5.4],
    ],
  },
  energia: {
    from: 0.4,
    to: 0.54,
    anchors: [
      [1.3, 4.1, -5.6],
      [5.1, 0.7, -5.5],
      [2.6, 0.5, -1.3],
    ],
  },
  industria: {
    from: 0.6,
    to: 0.735,
    anchors: [
      [-2.9, 1.6, -3],
      [-5.6, 0.5, -5.6],
      [-1, 3.5, -4.9],
    ],
  },
  construcao: {
    from: 0.785,
    to: 0.915,
    anchors: [
      [-2.1, 3.7, 3.25],
      [-1, 0.2, 5.4],
      [-4.4, 1.8, 6.7],
    ],
  },
};

/** Telas estreitas: duas etiquetas por capítulo e uma por segmento na vista geral. */
export const sceneLabels = (compact: boolean): LabelSpec[] =>
  segments.flatMap(({ id, sceneLabels: texts }) => {
    const { from, to, anchors } = placement[id];
    return texts.slice(0, compact ? 2 : 3).map((text, i) => ({
      id: `${id}|${text}`,
      text,
      anchor: anchors[i],
      from: from + i * 0.012,
      to,
      highlight: i === 0,
      inOverview: !compact || i === 0,
    }));
  });

import { create } from "zustand";
import type { NeedId } from "@/content/types";
import { recommend, type SegmentChoice } from "@/lib/recommend";

/** 1 segmento, 2 necessidade, 3 serviços, 4 contato, 5 resumo, 6 enviado. */
export type Step = 1 | 2 | 3 | 4 | 5 | 6;

type Data = {
  step: Step;
  segment: SegmentChoice | null;
  need: NeedId | null;
  needText: string;
  city: string;
  deadline: string | null;
  itemIds: string[];
};

type Actions = {
  setSegment: (segment: SegmentChoice) => void;
  setNeed: (need: NeedId) => void;
  setDetails: (details: Partial<Pick<Data, "needText" | "city" | "deadline">>) => void;
  toggleItem: (id: string) => void;
  goTo: (step: Step) => void;
  startWithSegment: (segment: SegmentChoice) => void;
  reset: () => void;
};

const initial: Data = {
  step: 1,
  segment: null,
  need: null,
  needText: "",
  city: "",
  deadline: null,
  itemIds: [],
};

const pick = (segment: Data["segment"], need: Data["need"]) =>
  segment && need ? recommend(segment, need) : [];

export const useSimulator = create<Data & Actions>()((set) => ({
  ...initial,
  setSegment: (segment) =>
    set((state) =>
      state.segment === segment ? {} : { segment, itemIds: pick(segment, state.need) },
    ),
  setNeed: (need) =>
    set((state) => (state.need === need ? {} : { need, itemIds: pick(state.segment, need) })),
  setDetails: (details) => set(details),
  toggleItem: (id) =>
    set(({ itemIds }) => ({
      itemIds: itemIds.includes(id) ? itemIds.filter((item) => item !== id) : [...itemIds, id],
    })),
  goTo: (step) =>
    set((state) => {
      const limit: Step = !state.segment ? 1 : !state.need ? 2 : 6;
      return { step: step > limit ? limit : step };
    }),
  startWithSegment: (segment) =>
    set((state) => ({ segment, step: 2, itemIds: pick(segment, state.need) })),
  reset: () => set(initial),
}));

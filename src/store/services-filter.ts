import { create } from "zustand";
import type { SegmentId } from "@/content/types";

export type ServicesFilter = SegmentId | "todos";

type State = { segment: ServicesFilter; setSegment: (segment: ServicesFilter) => void };

export const useServicesFilter = create<State>()((set) => ({
  segment: "todos",
  setSegment: (segment) => set({ segment }),
}));

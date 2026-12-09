import { useFrame } from "@react-three/fiber";
import { useRef } from "react";

type Props = { onSlow: () => void };

const SAMPLE = 90;
const SLOW = 1 / 42;

/** Avisa uma vez quando a média de um trecho fica abaixo de 42 quadros por segundo. */
export function FrameGuard({ onSlow }: Props) {
  const total = useRef({ frames: 0, time: 0, done: false });
  useFrame((_, delta) => {
    const sample = total.current;
    // Deltas longos são abas em segundo plano ou a cena voltando à tela.
    if (sample.done || delta > 0.25) return;
    sample.frames += 1;
    sample.time += delta;
    if (sample.frames < SAMPLE) return;
    if (sample.time / sample.frames > SLOW) {
      sample.done = true;
      onSlow();
    }
    sample.frames = 0;
    sample.time = 0;
  });
  return null;
}

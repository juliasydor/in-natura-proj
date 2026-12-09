import { useFrame } from "@react-three/fiber";
import { useRef, type ReactNode } from "react";
import type { Group } from "three";
import { settle, smooth, windowProgress } from "@/components/scene/lib/motion";

type Props = {
  /** Início da janela na linha do tempo (0 a 1). */
  at: number;
  span?: number;
  /** `grow` brota do chão; `drop` desce do alto; `stretch` se estende no eixo x. */
  mode?: "grow" | "drop" | "stretch";
  position?: [number, number, number];
  rotation?: [number, number, number];
  children: ReactNode;
};

/** Faz uma peça surgir numa janela da rolagem. Rolar para trás desmonta. */
export function Stage({ at, span = 0.04, mode = "grow", position, rotation, children }: Props) {
  const ref = useRef<Group>(null);
  const last = useRef(-1);

  useFrame(() => {
    const group = ref.current;
    const raw = windowProgress(at, span);
    if (!group || raw === last.current) return;
    last.current = raw;
    group.visible = raw > 0.001;
    if (mode === "grow") group.scale.setScalar(Math.max(0.001, settle(raw)));
    if (mode === "stretch") group.scale.set(Math.max(0.001, smooth(raw)), 1, 1);
    if (mode === "drop") {
      group.position.y = (1 - settle(raw)) * 3.5;
      group.scale.setScalar(Math.max(0.001, smooth(raw * 2.5)));
    }
  });

  return (
    <group position={position} rotation={rotation}>
      <group ref={ref} visible={false}>
        {children}
      </group>
    </group>
  );
}

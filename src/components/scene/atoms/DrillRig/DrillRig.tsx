import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import type { Group } from "three";
import { Solid } from "@/components/scene/atoms/Solid";
import { Block } from "@/components/scene/atoms/Block";
import { Rod } from "@/components/scene/atoms/Rod";
import { palette } from "@/components/scene/lib/palette";

type Props = {
  /** Profundidade do furo, que aparece no corte do terreno. */
  depth: number;
};

/** Tripé de sondagem. A haste gira e desce pela face do terreno. */
export function DrillRig({ depth }: Props) {
  const bit = useRef<Group>(null);
  useFrame((_, delta) => {
    if (bit.current) bit.current.rotation.y += Math.min(delta, 0.05) * 4;
  });
  return (
    <group>
      <Solid>
        {[0.35, -0.35].map((x) => (
          <Rod
            key={x}
            radius={0.035}
            height={1.75}
            segments={5}
            at={[x, 0, -0.5]}
            rotation={[0.24, 0, x * 0.56]}
            color={palette.orange}
          />
        ))}
        <Rod radius={0.04} height={1.75} segments={5} at={[0, 0, -0.06]} color={palette.orange} />
        <Block size={[0.3, 0.14, 0.3]} at={[0, 1.66, -0.06]} color={palette.ink} />
      </Solid>
      <group ref={bit} position={[0, 0, 0.06]}>
        <Solid>
          <Rod
            radius={0.06}
            height={depth + 1.5}
            at={[0, -depth, 0]}
            segments={6}
            color={palette.steel}
          />
          <Rod
            radius={0.02}
            top={0.11}
            height={0.3}
            at={[0, -depth - 0.24, 0]}
            segments={6}
            color={palette.orange}
          />
        </Solid>
      </group>
    </group>
  );
}

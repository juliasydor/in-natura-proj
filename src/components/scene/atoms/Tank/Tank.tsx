import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import type { Group } from "three";
import { Solid } from "@/components/scene/atoms/Solid";
import { Block } from "@/components/scene/atoms/Block";
import { Rod } from "@/components/scene/atoms/Rod";
import { palette } from "@/components/scene/lib/palette";

type Props = { radius: number; water?: string };

/** Tanque circular de ETE com o raspador girando. */
export function Tank({ radius, water = palette.water }: Props) {
  const arm = useRef<Group>(null);
  useFrame((_, delta) => {
    if (arm.current) arm.current.rotation.y += Math.min(delta, 0.05) * 0.35;
  });
  return (
    <group>
      <Solid>
        <Rod radius={radius} height={0.34} segments={24} color={palette.concrete} />
        <Rod radius={radius * 0.86} height={0.02} at={[0, 0.34, 0]} segments={24} color={water} />
        <Rod radius={0.09} height={0.5} color={palette.steel} />
      </Solid>
      <group ref={arm}>
        <Block size={[radius * 1.9, 0.06, 0.12]} at={[0, 0.4, 0]} color={palette.orange} />
      </group>
    </group>
  );
}

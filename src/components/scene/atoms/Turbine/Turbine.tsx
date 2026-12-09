import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import type { Group } from "three";
import { Solid } from "@/components/scene/atoms/Solid";
import { Block } from "@/components/scene/atoms/Block";
import { Rod } from "@/components/scene/atoms/Rod";
import { palette } from "@/components/scene/lib/palette";

type Props = { height: number; speed?: number };

export function Turbine({ height, speed = 1.3 }: Props) {
  const rotor = useRef<Group>(null);
  useFrame((_, delta) => {
    if (rotor.current) rotor.current.rotation.z -= Math.min(delta, 0.05) * speed;
  });
  return (
    <group>
      <Solid>
        <Rod radius={0.13} top={0.06} height={height} color={palette.white} />
        <Block size={[0.18, 0.18, 0.44]} at={[0, height - 0.06, 0.04]} color={palette.white} />
      </Solid>
      <group ref={rotor} position={[0, height + 0.03, 0.32]}>
        <Solid>
          <Rod
            radius={0.1}
            top={0.03}
            height={0.16}
            rotation={[Math.PI / 2, 0, 0]}
            color={palette.orange}
          />
          {[0, 1, 2].map((blade) => (
            <group key={blade} rotation={[0, 0, (blade * Math.PI * 2) / 3]}>
              <Rod
                radius={0.085}
                top={0.02}
                height={1.35}
                segments={4}
                at={[0, 0.05, 0.02]}
                color={palette.white}
              />
            </group>
          ))}
        </Solid>
      </group>
    </group>
  );
}

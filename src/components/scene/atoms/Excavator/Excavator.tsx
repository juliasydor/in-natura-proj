import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import type { Group } from "three";
import { Solid } from "@/components/scene/atoms/Solid";
import { Block } from "@/components/scene/atoms/Block";
import { palette } from "@/components/scene/lib/palette";

/** Escavadeira cavando no lugar. */
export function Excavator() {
  const cabin = useRef<Group>(null);
  const arm = useRef<Group>(null);
  useFrame(({ clock }) => {
    const time = clock.elapsedTime;
    if (cabin.current) cabin.current.rotation.y = Math.sin(time * 0.4) * 0.5;
    if (arm.current) arm.current.rotation.z = -0.5 + Math.sin(time * 0.8) * 0.18;
  });
  return (
    <group>
      <Solid>
        {[-0.22, 0.22].map((z) => (
          <Block key={z} size={[0.8, 0.18, 0.16]} at={[0, 0, z]} color={palette.ink} />
        ))}
      </Solid>
      <group ref={cabin} position={[0, 0.18, 0]}>
        <Solid>
          <Block size={[0.62, 0.26, 0.5]} at={[-0.08, 0, 0]} color={palette.orange} />
          <Block size={[0.28, 0.26, 0.24]} at={[0.04, 0.26, 0.12]} color={palette.glass} />
        </Solid>
        <group position={[0.2, 0.16, -0.1]} rotation={[0, 0, 0.75]}>
          <Block size={[0.75, 0.1, 0.1]} at={[0.36, 0, 0]} color={palette.orange} />
          <group ref={arm} position={[0.72, 0.05, 0]}>
            <Solid>
              <Block size={[0.09, 0.62, 0.09]} at={[0, -0.6, 0]} color={palette.orangeDark} />
              <Block size={[0.2, 0.16, 0.24]} at={[-0.06, -0.72, 0]} color={palette.ink} />
            </Solid>
          </group>
        </group>
      </group>
    </group>
  );
}

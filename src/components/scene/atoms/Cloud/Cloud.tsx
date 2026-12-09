import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import type { Group } from "three";
import { Solid } from "@/components/scene/atoms/Solid";
import { material } from "@/components/scene/lib/assets";
import { palette } from "@/components/scene/lib/palette";

type Props = { y: number; z: number; speed: number; offset: number; scale?: number };

const puffs: [number, number, number, number][] = [
  [0, 0, 0, 0.62],
  [0.7, -0.08, 0.1, 0.46],
  [-0.68, -0.1, -0.05, 0.42],
  [0.15, 0.1, 0.4, 0.4],
];

const RANGE = 18;

/** Atravessa o terreno devagar e some nas pontas. */
export function Cloud({ y, z, speed, offset, scale = 1 }: Props) {
  const ref = useRef<Group>(null);
  useFrame(({ clock }) => {
    if (!ref.current) return;
    const phase = (clock.elapsedTime * speed + offset) % 1;
    ref.current.position.x = (phase - 0.5) * RANGE;
    const fade = Math.min(1, Math.sin(phase * Math.PI) * 4) * Math.min(1, clock.elapsedTime / 2);
    ref.current.scale.setScalar(Math.max(0.001, fade * scale));
  });
  return (
    <group ref={ref} position={[0, y, z]} scale={0.001}>
      <Solid>
        {puffs.map(([px, py, pz, radius]) => (
          <mesh
            key={px}
            position={[px, py, pz]}
            scale={[radius, radius * 0.62, radius]}
            material={material(palette.white)}
            castShadow
          >
            <icosahedronGeometry args={[1, 1]} />
          </mesh>
        ))}
      </Solid>
    </group>
  );
}

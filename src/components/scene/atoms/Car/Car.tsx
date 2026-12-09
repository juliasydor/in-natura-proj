import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import type { Group } from "three";
import { Solid } from "@/components/scene/atoms/Solid";
import { Block } from "@/components/scene/atoms/Block";
import { palette } from "@/components/scene/lib/palette";

type Props = {
  color: string;
  /** Comprimento do trajeto: vai de 0 a −length, ou volta, com `back`. */
  length: number;
  speed: number;
  offset: number;
  back?: boolean;
  truck?: boolean;
};

export function Car({ color, length, speed, offset, back, truck }: Props) {
  const ref = useRef<Group>(null);
  useFrame(({ clock }) => {
    if (!ref.current) return;
    const phase = (clock.elapsedTime * speed + offset) % 1;
    ref.current.position.x = -length * (back ? 1 - phase : phase);
    // Some nas pontas do terreno em vez de aparecer do nada.
    ref.current.scale.setScalar(Math.max(0.001, Math.min(1, Math.sin(phase * Math.PI) * 12)));
  });
  return (
    <group ref={ref} position={[0, 0.06, back ? 0.31 : -0.31]}>
      <group rotation={[0, back ? 0 : Math.PI, 0]}>
        <Solid>
          {truck ? (
            <>
              <Block size={[0.78, 0.4, 0.32]} at={[-0.18, 0.1, 0]} color={color} />
              <Block size={[0.24, 0.3, 0.3]} at={[0.36, 0.08, 0]} color={palette.white} />
              <Block size={[1.04, 0.1, 0.26]} at={[-0.04, 0, 0]} color={palette.ink} />
            </>
          ) : (
            <>
              <Block size={[0.5, 0.13, 0.26]} at={[0, 0.06, 0]} color={color} />
              <Block size={[0.26, 0.11, 0.22]} at={[-0.03, 0.19, 0]} color={palette.glass} />
              <Block size={[0.4, 0.07, 0.28]} color={palette.ink} />
            </>
          )}
        </Solid>
      </group>
    </group>
  );
}

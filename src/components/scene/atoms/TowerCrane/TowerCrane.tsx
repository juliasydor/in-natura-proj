import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import type { Group } from "three";
import { Solid } from "@/components/scene/atoms/Solid";
import { Block } from "@/components/scene/atoms/Block";
import { palette } from "@/components/scene/lib/palette";

const HEIGHT = 4.9;
const M = 0.15;

/** Grua com a lança oscilando sobre a obra. */
export function TowerCrane() {
  const jib = useRef<Group>(null);
  const load = useRef<Group>(null);
  useFrame(({ clock }) => {
    if (jib.current) jib.current.rotation.y = Math.sin(clock.elapsedTime * 0.22) * 0.6;
    if (load.current) load.current.position.y = -0.75 + Math.sin(clock.elapsedTime * 0.5) * 0.3;
  });
  return (
    <group>
      <Solid>
        <Block size={[0.7, 0.14, 0.7]} color={palette.concrete} />
        {[1, -1].flatMap((sx) =>
          [1, -1].map((sz) => (
            <Block
              key={`${sx}${sz}`}
              size={[0.06, HEIGHT, 0.06]}
              at={[sx * M, 0.1, sz * M]}
              color={palette.orange}
            />
          )),
        )}
        {Array.from({ length: 9 }, (_, i) => (
          <Block
            key={i}
            size={[M * 2, 0.04, M * 2]}
            at={[0, 0.5 + i * 0.52, 0]}
            color={palette.orangeDark}
          />
        ))}
      </Solid>
      <group ref={jib} position={[0, HEIGHT + 0.1, 0]}>
        <Solid>
          <Block size={[0.42, 0.36, 0.42]} color={palette.white} />
          <Block size={[0.14, 0.14, 3.4]} at={[0, 0.36, 1.6]} color={palette.orange} />
          <Block size={[0.14, 0.14, 1.3]} at={[0, 0.36, -0.7]} color={palette.orange} />
          <Block size={[0.4, 0.4, 0.4]} at={[0, 0.06, -1.2]} color={palette.ink} />
          <Block size={[0.08, 0.7, 0.08]} at={[0, 0.5, 0]} color={palette.orange} />
        </Solid>
        <group ref={load} position={[0, -0.75, 2.7]}>
          <Solid>
            <Block size={[0.025, 1.4, 0.025]} color={palette.ink} castShadow={false} />
            <Block size={[0.5, 0.08, 0.7]} at={[0, -0.08, 0]} color={palette.white} />
          </Solid>
        </group>
      </group>
    </group>
  );
}

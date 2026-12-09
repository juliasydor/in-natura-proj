import type { Ref } from "react";
import type { Group } from "three";
import { Solid } from "@/components/scene/atoms/Solid";
import { Block } from "@/components/scene/atoms/Block";
import { palette } from "@/components/scene/lib/palette";

export const CRANE_HEIGHT = 2.9;
const LEGS_Z = [1.25, 3.05];

type Props = { ref: Ref<Group>; trolley: Ref<Group> };

/** Pórtico sobre o cais, com a lança avançando sobre o rio. Corre em x sobre trilhos. */
export function PortCrane({ ref, trolley }: Props) {
  return (
    <group ref={ref}>
      <Solid>
        {[-0.75, 0.75].flatMap((x) =>
          LEGS_Z.map((z) => (
            <Block
              key={`${x}|${z}`}
              size={[0.14, CRANE_HEIGHT, 0.14]}
              at={[x, 0, z]}
              color={palette.orange}
            />
          )),
        )}
        {LEGS_Z.flatMap((z) =>
          [CRANE_HEIGHT * 0.55, CRANE_HEIGHT].map((y) => (
            <Block
              key={`${z}|${y}`}
              size={[1.64, 0.16, 0.16]}
              at={[0, y, z]}
              color={palette.orange}
            />
          )),
        )}
        {[-0.34, 0.34].map((x) => (
          <Block
            key={x}
            size={[0.14, 0.18, 4.5]}
            at={[x, CRANE_HEIGHT, 1.3]}
            color={palette.orangeDark}
          />
        ))}
      </Solid>
      <group ref={trolley}>
        <Solid>
          <Block size={[0.6, 0.14, 0.34]} at={[0, CRANE_HEIGHT - 0.08, 0]} color={palette.ink} />
          <Block
            size={[0.34, 0.3, 0.26]}
            at={[0.55, CRANE_HEIGHT - 0.3, 0]}
            color={palette.white}
          />
        </Solid>
      </group>
    </group>
  );
}

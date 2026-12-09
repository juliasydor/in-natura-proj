import { Solid } from "@/components/scene/atoms/Solid";
import { Block } from "@/components/scene/atoms/Block";
import { Stage } from "@/components/scene/atoms/Stage";
import { palette } from "@/components/scene/lib/palette";

const FLOORS = 6;
const FLOOR_HEIGHT = 0.58;
const W = 2.1;
const D = 1.8;

type Props = { at: number; span: number };

/** Sobe um andar de cada vez ao longo da janela [at, at + span]. */
export function Building({ at, span }: Props) {
  const step = span / FLOORS;
  return (
    <group>
      <Block size={[W + 0.3, 0.1, D + 0.3]} color={palette.concrete} />
      {Array.from({ length: FLOORS }, (_, floor) => {
        const open = floor >= FLOORS - 2;
        return (
          <Stage key={floor} at={at + floor * step} span={step * 1.6} mode="drop">
            <group position={[0, 0.1 + floor * FLOOR_HEIGHT, 0]}>
              <Solid>
                {open ? (
                  <Block size={[0.5, FLOOR_HEIGHT - 0.1, 0.5]} color={palette.steel} />
                ) : (
                  <Block
                    size={[W - 0.24, FLOOR_HEIGHT - 0.1, D - 0.24]}
                    color={floor % 2 ? palette.glass : palette.waterLight}
                  />
                )}
                {[1, -1].flatMap((sx) =>
                  [1, -1].map((sz) => (
                    <Block
                      key={`${sx}${sz}`}
                      size={[0.14, FLOOR_HEIGHT - 0.1, 0.14]}
                      at={[sx * (W / 2 - 0.09), 0, sz * (D / 2 - 0.09)]}
                      color={palette.white}
                    />
                  )),
                )}
                <Block
                  size={[W, 0.1, D]}
                  at={[0, FLOOR_HEIGHT - 0.1, 0]}
                  color={floor === FLOORS - 1 ? palette.orange : palette.white}
                />
              </Solid>
            </group>
          </Stage>
        );
      })}
    </group>
  );
}

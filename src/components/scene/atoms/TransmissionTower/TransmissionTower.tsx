import { Solid } from "@/components/scene/atoms/Solid";
import { Block } from "@/components/scene/atoms/Block";
import { Rod } from "@/components/scene/atoms/Rod";
import { palette } from "@/components/scene/lib/palette";

export const TOWER_ARMS = [2.05, 2.55, 3.0];
const HEIGHT = 3.3;
const LEAN = 0.115;

/** Torre de treliça simplificada; os braços ficam no eixo z. */
export function TransmissionTower() {
  return (
    <Solid>
      {[1, -1].flatMap((sx) =>
        [1, -1].map((sz) => (
          <Rod
            key={`${sx}${sz}`}
            radius={0.035}
            height={HEIGHT}
            segments={4}
            at={[sx * 0.36, 0, sz * 0.36]}
            rotation={[-sz * LEAN, 0, sx * LEAN]}
            color={palette.steel}
          />
        )),
      )}
      {[0.6, 1.2, 1.75].map((y) => {
        const width = 0.72 * (1 - y / (HEIGHT + 0.1)) + 0.04;
        return <Block key={y} size={[width, 0.04, width]} at={[0, y, 0]} color={palette.steel} />;
      })}
      {TOWER_ARMS.map((y, i) => (
        <Block
          key={y}
          size={[0.06, 0.06, 1.7 - i * 0.35]}
          at={[0, y, 0]}
          color={i === 0 ? palette.orange : palette.steel}
        />
      ))}
    </Solid>
  );
}

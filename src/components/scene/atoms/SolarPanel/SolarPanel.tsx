import { Solid } from "@/components/scene/atoms/Solid";
import { Block } from "@/components/scene/atoms/Block";
import { Rod } from "@/components/scene/atoms/Rod";
import { palette } from "@/components/scene/lib/palette";

/** Mesa de painéis inclinada. */
export function SolarPanel() {
  return (
    <Solid>
      <Rod radius={0.04} height={0.34} segments={5} color={palette.steel} />
      <group position={[0, 0.3, 0]} rotation={[0.5, 0, 0]}>
        <Block size={[1.1, 0.05, 0.62]} color={palette.white} />
        {[-0.36, 0, 0.36].map((x) => (
          <Block key={x} size={[0.32, 0.02, 0.54]} at={[x, 0.05, 0]} color={palette.blue} />
        ))}
      </group>
    </Solid>
  );
}

import { Car } from "@/components/scene/atoms/Car";
import { Road } from "@/components/scene/atoms/Road";
import { Stage } from "@/components/scene/atoms/Stage";
import { palette } from "@/components/scene/lib/palette";
import { HALF } from "@/components/scene/lib/terrain";

const LENGTH = HALF * 2;

/** Rodovia de ponta a ponta, com tráfego nos dois sentidos. */
export function Highway() {
  return (
    <group position={[HALF, 0, 5.4]}>
      <Stage at={0.155} span={0.075} mode="stretch">
        <Road length={LENGTH} />
      </Stage>
      <Stage at={0.215} span={0.02}>
        <Car color={palette.white} length={LENGTH} speed={0.075} offset={0.1} />
        <Car color={palette.leaf} length={LENGTH} speed={0.075} offset={0.55} truck />
        <Car color={palette.orange} length={LENGTH} speed={0.085} offset={0.3} back />
        <Car color={palette.blue} length={LENGTH} speed={0.085} offset={0.8} back truck />
      </Stage>
    </group>
  );
}

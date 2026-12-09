import { Solid } from "@/components/scene/atoms/Solid";
import { Block } from "@/components/scene/atoms/Block";
import { Factory } from "@/components/scene/atoms/Factory";
import { Rod } from "@/components/scene/atoms/Rod";
import { Smoke } from "@/components/scene/atoms/Smoke";
import { Stage } from "@/components/scene/atoms/Stage";
import { Tank } from "@/components/scene/atoms/Tank";
import { palette } from "@/components/scene/lib/palette";

const CHIMNEY = 2.7;

/** Fábrica, chaminé com filtro e estação de tratamento de efluentes. */
export function IndustrialPlant() {
  return (
    <group>
      <Stage at={0.555} span={0.04} position={[-2.9, 0, -3]}>
        <Block size={[5.4, 0.05, 2.5]} color={palette.concrete} castShadow={false} />
        <group position={[0, 0.05, 0]} rotation={[0, Math.PI, 0]}>
          <Factory />
        </group>
      </Stage>
      <Stage at={0.58} span={0.04} position={[-1, 0, -4.9]}>
        <Solid>
          <Rod radius={0.42} height={0.3} segments={8} color={palette.concrete} />
          <Rod radius={0.28} top={0.19} height={CHIMNEY} segments={12} color={palette.white} />
          <Rod
            radius={0.225}
            top={0.215}
            height={0.3}
            at={[0, CHIMNEY * 0.72, 0]}
            segments={12}
            color={palette.orange}
          />
        </Solid>
      </Stage>
      <Stage at={0.615} span={0.03} position={[-1, CHIMNEY, -4.9]}>
        <Smoke filterAt={0.62} />
      </Stage>
      <Stage at={0.59} span={0.035} position={[-5.6, 0, -5.6]}>
        <Tank radius={1.02} water="#8a9a6a" />
      </Stage>
      <Stage at={0.602} span={0.035} position={[-3.1, 0, -5.8]}>
        <Tank radius={1.02} water="#7fb3cf" />
      </Stage>
      <Stage at={0.614} span={0.035} position={[-6.2, 0, -3.4]}>
        <Tank radius={0.62} />
      </Stage>
      <Stage at={0.625} span={0.02}>
        <Solid>
          <Block size={[0.7, 0.1, 0.1]} at={[-4.35, 0.12, -5.7]} color={palette.steel} />
          <Block size={[0.1, 0.1, 1.2]} at={[-3.1, 0.12, -4.5]} color={palette.steel} />
          <Block size={[0.1, 0.1, 1]} at={[-6.1, 0.12, -4.4]} color={palette.steel} />
        </Solid>
      </Stage>
    </group>
  );
}

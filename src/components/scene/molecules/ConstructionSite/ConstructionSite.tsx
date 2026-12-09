import { Solid } from "@/components/scene/atoms/Solid";
import { Block } from "@/components/scene/atoms/Block";
import { Building } from "@/components/scene/atoms/Building";
import { DrillRig } from "@/components/scene/atoms/DrillRig";
import { Excavator } from "@/components/scene/atoms/Excavator";
import { Rod } from "@/components/scene/atoms/Rod";
import { Stage } from "@/components/scene/atoms/Stage";
import { TowerCrane } from "@/components/scene/atoms/TowerCrane";
import { palette } from "@/components/scene/lib/palette";
import { HALF } from "@/components/scene/lib/terrain";

/** Prédio subindo andar por andar, grua, escavadeira e sondagem no corte do terreno. */
export function ConstructionSite() {
  return (
    <group>
      <Stage at={0.745} span={0.03} position={[-3.6, 0, 3.25]}>
        <Block size={[5.7, 0.04, 2.5]} color={palette.soil} castShadow={false} />
      </Stage>
      <Stage at={0.755} span={0.02} position={[-2.1, 0.04, 3.25]}>
        <Building at={0.765} span={0.1} />
      </Stage>
      <Stage at={0.76} span={0.035} position={[-4.1, 0.04, 3.1]} rotation={[0, Math.PI / 2, 0]}>
        <TowerCrane />
      </Stage>
      <Stage at={0.785} span={0.03} position={[-5.5, 0.04, 3.7]} rotation={[0, Math.PI * 0.8, 0]}>
        <Excavator />
      </Stage>
      <Stage at={0.79} span={0.03}>
        <Solid>
          <Rod
            radius={0.5}
            top={0.06}
            height={0.45}
            at={[-5.9, 0.04, 2.6]}
            segments={7}
            color={palette.soilDark}
          />
          {[0, 1, 2].map((i) => (
            <Block
              key={i}
              size={[0.8, 0.07, 0.42]}
              at={[-4.9, 0.04 + i * 0.09, 2.35]}
              color={palette.white}
            />
          ))}
        </Solid>
      </Stage>
      <Stage at={0.8} span={0.035} position={[-4.4, 0, HALF]}>
        <DrillRig depth={2.1} />
      </Stage>
    </group>
  );
}

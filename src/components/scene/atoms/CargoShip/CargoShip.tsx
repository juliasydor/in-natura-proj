import { useMemo } from "react";
import { ExtrudeGeometry, Shape } from "three";
import { Solid } from "@/components/scene/atoms/Solid";
import { Block } from "@/components/scene/atoms/Block";
import { material } from "@/components/scene/lib/assets";
import { palette } from "@/components/scene/lib/palette";

export const DECK = 0.42;

/** Casco com a proa em x positivo; a linha d'água fica em y = 0. */
export function CargoShip() {
  const hull = useMemo(() => {
    const shape = new Shape();
    shape.moveTo(-2.6, -0.5);
    shape.lineTo(1.9, -0.5);
    shape.lineTo(2.7, 0);
    shape.lineTo(1.9, 0.5);
    shape.lineTo(-2.6, 0.5);
    shape.closePath();
    return new ExtrudeGeometry(shape, { depth: DECK + 0.1, bevelEnabled: false })
      .rotateX(-Math.PI / 2)
      .translate(0, -0.1, 0);
  }, []);
  return (
    <Solid>
      <mesh geometry={hull} material={material(palette.leafDark)} castShadow receiveShadow />
      <Block size={[4.5, 0.06, 1.02]} at={[-0.35, DECK - 0.16, 0]} color={palette.white} />
      <Block size={[0.5, 0.95, 0.78]} at={[-2.25, DECK, 0]} color={palette.white} />
      <Block size={[0.52, 0.14, 0.8]} at={[-2.25, DECK + 0.62, 0]} color={palette.blue} />
      <Block size={[0.2, 0.4, 0.24]} at={[-2.3, DECK + 0.95, 0]} color={palette.orange} />
    </Solid>
  );
}

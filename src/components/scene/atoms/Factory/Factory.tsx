import { useMemo } from "react";
import { ExtrudeGeometry, Shape } from "three";
import { Solid } from "@/components/scene/atoms/Solid";
import { Block } from "@/components/scene/atoms/Block";
import { Rod } from "@/components/scene/atoms/Rod";
import { material } from "@/components/scene/lib/assets";
import { palette } from "@/components/scene/lib/palette";

const BAY = 0.95;
const DEPTH = 1.9;

/** Galpão com telhado dente de serra, escritório e silos. */
export function Factory() {
  const tooth = useMemo(() => {
    const shape = new Shape();
    shape.moveTo(0, 0);
    shape.lineTo(BAY, 0);
    shape.lineTo(0, 0.5);
    return new ExtrudeGeometry(shape, { depth: DEPTH, bevelEnabled: false }).translate(
      0,
      0,
      -DEPTH / 2,
    );
  }, []);
  return (
    <Solid>
      <Block size={[BAY * 3, 1.05, DEPTH]} color={palette.white} />
      <Block size={[BAY * 3 + 0.02, 0.22, DEPTH + 0.02]} at={[0, 0.58, 0]} color={palette.glass} />
      {[0, 1, 2].map((i) => (
        <mesh
          key={i}
          geometry={tooth}
          material={material(palette.leaf)}
          position={[-BAY * 1.5 + i * BAY, 1.05, 0]}
          castShadow
          receiveShadow
        />
      ))}
      {[-0.6, 0.4].map((x) => (
        <Block key={x} size={[0.6, 0.5, DEPTH + 0.06]} at={[x, 0, 0]} color={palette.orange} />
      ))}
      <Block size={[0.9, 0.7, 1.1]} at={[-BAY * 1.5 - 0.45, 0, 0.3]} color={palette.concrete} />
      {[-0.65, -0.03].map((z) => (
        <group key={z} position={[BAY * 1.5 + 0.42, 0, z]}>
          <Rod radius={0.27} height={1.25} color={palette.concrete} segments={12} />
          <Rod
            radius={0.27}
            top={0.04}
            height={0.18}
            at={[0, 1.25, 0]}
            color={palette.steel}
            segments={12}
          />
        </group>
      ))}
    </Solid>
  );
}

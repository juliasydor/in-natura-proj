import { material, unitBox } from "@/components/scene/lib/assets";

type Vec3 = [number, number, number];
type Props = {
  size: Vec3;
  /** Centro da base, para empilhar peças sem somar meias alturas. */
  at?: Vec3;
  color: string;
  rotation?: Vec3;
  castShadow?: boolean;
};

export function Block({ size, at = [0, 0, 0], color, rotation, castShadow = true }: Props) {
  return (
    <mesh
      geometry={unitBox}
      material={material(color)}
      scale={size}
      position={[at[0], at[1] + size[1] / 2, at[2]]}
      rotation={rotation}
      castShadow={castShadow}
      receiveShadow
    />
  );
}

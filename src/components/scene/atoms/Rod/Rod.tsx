import { cylinder, material } from "@/components/scene/lib/assets";

type Props = {
  radius: number;
  /** Raio do topo, quando afunila. */
  top?: number;
  height: number;
  at?: [number, number, number];
  color: string;
  rotation?: [number, number, number];
  segments?: number;
  castShadow?: boolean;
};

/** Cilindro ou cone truncado com a base em `at`. */
export function Rod({
  radius,
  top = radius,
  height,
  at,
  color,
  rotation,
  segments = 10,
  castShadow = true,
}: Props) {
  return (
    <mesh
      geometry={cylinder(top, radius, segments)}
      material={material(color)}
      scale={[1, height, 1]}
      position={at}
      rotation={rotation}
      castShadow={castShadow}
      receiveShadow
    />
  );
}

import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import {
  Color,
  IcosahedronGeometry,
  MeshStandardMaterial,
  Object3D,
  type InstancedMesh,
} from "three";
import { material } from "@/components/scene/lib/assets";
import { palette } from "@/components/scene/lib/palette";

const COUNT = 16;
const RISE = 2.3;
const dirty = new Color("#7f8782");
const clean = new Color("#cfe9c1");
const dummy = new Object3D();
const color = new Color();

type Props = {
  /** Altura, a partir da boca da chaminé, em que a fumaça cruza o filtro. */
  filterAt: number;
};

/** Sai cinza e fica verde-clara depois do filtro. */
export function Smoke({ filterAt }: Props) {
  const ref = useRef<InstancedMesh>(null);
  const geometry = useMemo(() => new IcosahedronGeometry(1, 0), []);
  const surface = useMemo(() => new MeshStandardMaterial({ flatShading: true, roughness: 1 }), []);
  useFrame(({ clock }) => {
    const mesh = ref.current;
    if (!mesh) return;
    for (let i = 0; i < COUNT; i++) {
      const phase = (clock.elapsedTime * 0.2 + i / COUNT) % 1;
      const y = phase * RISE;
      dummy.position.set(
        Math.sin(phase * 5 + i) * 0.1 * phase + phase * phase * 0.7,
        y,
        Math.cos(phase * 4 + i * 2) * 0.1 * phase,
      );
      dummy.scale.setScalar((0.1 + phase * 0.22) * Math.min(1, (1 - phase) * 3.5));
      dummy.rotation.set(i, phase * 2, i * 2);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
      color.lerpColors(dirty, clean, Math.min(1, Math.max(0, (y - filterAt) * 8 + 0.5)));
      mesh.setColorAt(i, color);
    }
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  });
  return (
    <group>
      <mesh
        position={[0, filterAt, 0]}
        rotation={[Math.PI / 2, 0, 0]}
        material={material(palette.leaf)}
        castShadow
      >
        <torusGeometry args={[0.36, 0.06, 6, 16]} />
      </mesh>
      <instancedMesh ref={ref} args={[geometry, surface, COUNT]} frustumCulled={false} />
    </group>
  );
}

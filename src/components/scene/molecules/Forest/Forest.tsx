import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import {
  Color,
  ConeGeometry,
  CylinderGeometry,
  IcosahedronGeometry,
  MeshLambertMaterial,
  Object3D,
  type InstancedMesh,
} from "three";
import { material } from "@/components/scene/lib/assets";
import { clamp01, seeded, settle, smooth } from "@/components/scene/lib/motion";
import { palette } from "@/components/scene/lib/palette";
import { HALF, isRiver } from "@/components/scene/lib/terrain";
import { storyProgress } from "@/lib/story";

type Tree = {
  x: number;
  z: number;
  size: number;
  pine: boolean;
  tint: number;
  /** Segundos após o carregamento em que brota. */
  delay: number;
  /** Momento da história em que dá lugar a uma obra. */
  clearAt?: number;
  /** Momento em que é plantada (recuperação de APP). */
  plantAt?: number;
};

/** Áreas ocupadas pelas obras: [x mín., z mín., x máx., z máx., momento em que abrem]. */
const sites: [number, number, number, number, number][] = [
  [-7, 4.4, 7, 6.35, 0.14],
  [0.7, 0.9, 7, 4.4, 0.15],
  [0.4, -3, 7, -1, 0.34],
  [3.1, -7, 7, -4, 0.36],
  [0, -7, 2.9, -4.2, 0.34],
  [2.5, -4.9, 4, -3.5, 0.35],
  [5.5, -4, 7, -2.5, 0.35],
  [-5.7, -4.1, -0.4, -1.5, 0.54],
  [-7, -7, -1.9, -4.4, 0.55],
  [-7, -4.4, -5.3, -2.5, 0.55],
  [-1.8, -5.4, -0.2, -3.9, 0.54],
  [-6.8, 1.7, -0.6, 4.6, 0.73],
  [-5.3, 6.2, -3.5, 7, 0.78],
];

const tints = [palette.leaf, palette.leafLight, palette.leafDark, palette.leaf].map(
  (entry) => new Color(entry),
);

function plantForest(): Tree[] {
  const random = seeded(2009);
  const trees: Tree[] = [];
  for (let tries = 0; tries < 2600 && trees.length < 170; tries++) {
    const x = (random() * 2 - 1) * (HALF - 0.4);
    const z = (random() * 2 - 1) * (HALF - 0.4);
    if (isRiver(x, z, 0.4)) continue;
    if (trees.some((tree) => Math.hypot(tree.x - x, tree.z - z) < 0.72)) continue;
    const site = sites.find(([x0, z0, x1, z1]) => x > x0 && x < x1 && z > z0 && z < z1);
    trees.push({
      x,
      z,
      size: 0.7 + random() * 0.55,
      pine: random() > 0.5,
      tint: Math.floor(random() * tints.length),
      delay: 1 + random() * 1.1,
      clearAt: site && site[4] + random() * 0.015,
    });
  }
  // Mata ciliar replantada nas duas margens durante o capítulo de energia.
  for (let i = 0; i < 18; i++) {
    const x = -0.2 + i * 0.4;
    trees.push({
      x: x + random() * 0.15,
      z: -1.28 - random() * 0.22,
      size: 0.45 + random() * 0.2,
      pine: i % 3 === 0,
      tint: i % 2,
      delay: 0,
      plantAt: 0.41 + i * 0.004,
    });
  }
  return trees;
}

const dummy = new Object3D();

/** Todas as árvores em três malhas instanciadas: troncos, copas cônicas e redondas. */
export function Forest() {
  const trunks = useRef<InstancedMesh>(null);
  const pines = useRef<InstancedMesh>(null);
  const crowns = useRef<InstancedMesh>(null);
  const elapsed = useRef(0);
  const last = useRef(-1);
  const scales = useRef<number[]>([]);

  const { trees, geometry, foliage } = useMemo(
    () => ({
      trees: plantForest(),
      geometry: {
        trunk: new CylinderGeometry(0.05, 0.07, 0.4, 5).translate(0, 0.2, 0),
        pine: new ConeGeometry(0.32, 0.95, 6).translate(0, 0.78, 0),
        crown: new IcosahedronGeometry(0.36, 0).translate(0, 0.68, 0),
      },
      foliage: new MeshLambertMaterial({ flatShading: true }),
    }),
    [],
  );

  useEffect(() => {
    trees.forEach((tree, i) => {
      (tree.pine ? pines : crowns).current?.setColorAt(i, tints[tree.tint]);
    });
  }, [trees]);

  useFrame((_, delta) => {
    const meshes = [trunks.current, pines.current, crowns.current];
    const growing = elapsed.current < 3;
    const t = storyProgress.current;
    if (!meshes.every(Boolean) || (!growing && Math.abs(t - last.current) < 0.0002)) return;
    elapsed.current += Math.min(delta, 0.05);
    last.current = t;

    let changed = false;
    trees.forEach((tree, i) => {
      let grown = settle((elapsed.current - tree.delay) / 0.7);
      if (tree.plantAt) grown = settle((t - tree.plantAt) / 0.03);
      if (tree.clearAt) grown *= 1 - smooth(clamp01((t - tree.clearAt) / 0.025));
      const scale = Math.max(0.0001, grown * tree.size);
      if (scales.current[i] === scale) return;
      scales.current[i] = scale;
      changed = true;
      dummy.position.set(tree.x, 0, tree.z);
      dummy.rotation.y = tree.x * 7;
      dummy.scale.setScalar(scale);
      dummy.updateMatrix();
      trunks.current!.setMatrixAt(i, dummy.matrix);
      (tree.pine ? pines : crowns).current!.setMatrixAt(i, dummy.matrix);
      // A outra copa fica recolhida neste índice.
      dummy.scale.setScalar(0);
      dummy.updateMatrix();
      (tree.pine ? crowns : pines).current!.setMatrixAt(i, dummy.matrix);
    });
    if (changed) meshes.forEach((mesh) => (mesh!.instanceMatrix.needsUpdate = true));
  });

  const shared = { castShadow: true, receiveShadow: true, frustumCulled: false };
  return (
    <group>
      <instancedMesh
        ref={trunks}
        args={[geometry.trunk, material(palette.trunk), trees.length]}
        {...shared}
      />
      <instancedMesh ref={pines} args={[geometry.pine, foliage, trees.length]} {...shared} />
      <instancedMesh ref={crowns} args={[geometry.crown, foliage, trees.length]} {...shared} />
    </group>
  );
}

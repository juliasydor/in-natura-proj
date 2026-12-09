import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import {
  CanvasTexture,
  ExtrudeGeometry,
  Shape,
  type BufferGeometry,
  type Group,
  type MeshBasicMaterial,
} from "three";
import { Solid } from "@/components/scene/atoms/Solid";
import { Block } from "@/components/scene/atoms/Block";
import { material } from "@/components/scene/lib/assets";
import { settle, smooth } from "@/components/scene/lib/motion";
import { palette } from "@/components/scene/lib/palette";
import { HALF, LEVELS, riverCenter, riverHalfWidth } from "@/components/scene/lib/terrain";

type Side = 1 | -1;

const STEPS = 48;
const xs = Array.from({ length: STEPS + 1 }, (_, i) => -HALF + (i / STEPS) * HALF * 2);
const edge = (x: number, side: Side) => riverCenter(x) + side * riverHalfWidth(x);

/** Extruda um contorno desenhado em (x, z) entre duas alturas. */
function extrude(outline: [number, number][], bottom: number, top: number): BufferGeometry {
  const shape = new Shape();
  outline.forEach(([x, z], i) => (i ? shape.lineTo(x, -z) : shape.moveTo(x, -z)));
  return new ExtrudeGeometry(shape, { depth: top - bottom, bevelEnabled: false })
    .rotateX(-Math.PI / 2)
    .translate(0, bottom, 0);
}

const bank = (side: Side, bottom: number, top: number) =>
  extrude(
    [
      ...xs.map((x): [number, number] => [x, edge(x, side)]),
      [HALF, side * HALF],
      [-HALF, side * HALF],
    ],
    bottom,
    top,
  );

const riverBody = () =>
  extrude(
    [
      ...xs.map((x): [number, number] => [x, edge(x, 1)]),
      ...[...xs].reverse().map((x): [number, number] => [x, edge(x, -1)]),
    ],
    LEVELS.riverBed,
    LEVELS.water,
  );

/** Pedras à mostra no corte lateral da rocha: [x, z, altura, tamanho]. */
const stones: [number, number, number, number][] = [
  [-5.2, HALF, -2.6, 0.34],
  [-1.6, HALF, -2.85, 0.24],
  [2.4, HALF, -2.5, 0.38],
  [5.4, HALF, -2.8, 0.26],
  [HALF, -5, -2.55, 0.36],
  [HALF, -1.4, -2.8, 0.26],
  [HALF, 3.1, -2.6, 0.32],
  [-HALF, -4.2, -2.7, 0.34],
  [-HALF, 0.8, -2.5, 0.26],
  [-HALF, 4.6, -2.75, 0.36],
  [-4.3, -HALF, -2.6, 0.32],
  [0.6, -HALF, -2.75, 0.36],
  [4.8, -HALF, -2.5, 0.26],
];

function shadowTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 256;
  const context = canvas.getContext("2d")!;
  const gradient = context.createRadialGradient(128, 128, 30, 128, 128, 128);
  gradient.addColorStop(0, "rgba(18,48,13,.42)");
  gradient.addColorStop(0.55, "rgba(18,48,13,.14)");
  gradient.addColorStop(1, "rgba(18,48,13,0)");
  context.fillStyle = gradient;
  context.fillRect(0, 0, 256, 256);
  return new CanvasTexture(canvas);
}

/** Corte do terreno: rocha, solo, rio e duas margens de grama. Monta-se ao carregar. */
export function TerrainSlab() {
  const rock = useRef<Group>(null);
  const soil = useRef<Group>(null);
  const grass = useRef<Group>(null);
  const water = useRef<Group>(null);
  const shadow = useRef<MeshBasicMaterial>(null);
  const elapsed = useRef(0);

  const geometry = useMemo(
    () => ({
      grass: [bank(1, LEVELS.grass, 0), bank(-1, LEVELS.grass, 0)],
      soil: [bank(1, LEVELS.riverBed, LEVELS.grass), bank(-1, LEVELS.riverBed, LEVELS.grass)],
      water: riverBody(),
      shadow: shadowTexture(),
    }),
    [],
  );

  useFrame((_, delta) => {
    if (elapsed.current > 2.2) return;
    elapsed.current += Math.min(delta, 0.05);
    const time = elapsed.current;
    const fall = (group: Group | null, start: number) => {
      if (!group) return;
      const p = (time - start) / 0.75;
      group.visible = p > 0;
      group.position.y = (1 - settle(p)) * 5;
    };
    fall(rock.current, 0);
    fall(soil.current, 0.18);
    fall(grass.current, 0.36);
    if (water.current) {
      const p = smooth((time - 0.95) / 0.9);
      water.current.visible = p > 0.001;
      water.current.scale.x = Math.max(0.001, p);
    }
    if (shadow.current) shadow.current.opacity = smooth(time / 0.9);
  });

  const side = HALF * 2;
  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, LEVELS.rock - 0.06, 0]}>
        <planeGeometry args={[27, 27]} />
        <meshBasicMaterial
          ref={shadow}
          map={geometry.shadow}
          transparent
          opacity={0}
          depthWrite={false}
        />
      </mesh>
      <group ref={rock} visible={false}>
        <Solid castShadow={false}>
          <Block
            size={[side, LEVELS.soil - LEVELS.rock, side]}
            at={[0, LEVELS.rock, 0]}
            color={palette.rock}
          />
          {stones.map(([x, z, y, size]) => (
            <mesh
              key={`${x}|${z}`}
              position={[x, y, z]}
              rotation={[x, y, z]}
              scale={[size * 1.5, size, size * 1.5]}
              material={material(palette.rockLight)}
            >
              <icosahedronGeometry args={[0.8, 0]} />
            </mesh>
          ))}
        </Solid>
      </group>
      <group ref={soil} visible={false}>
        <Solid castShadow={false}>
          <Block
            size={[side, LEVELS.riverBed - LEVELS.soil, side]}
            at={[0, LEVELS.soil, 0]}
            color={palette.soilDark}
          />
          {geometry.soil.map((entry, i) => (
            <mesh key={i} geometry={entry} material={material(palette.soil)} receiveShadow />
          ))}
        </Solid>
      </group>
      <group ref={grass} visible={false}>
        <Solid castShadow={false}>
          {geometry.grass.map((entry, i) => (
            <mesh key={i} geometry={entry} material={material(palette.grass)} receiveShadow />
          ))}
        </Solid>
      </group>
      <group ref={water} visible={false}>
        <mesh geometry={geometry.water} material={material(palette.water)} receiveShadow />
      </group>
    </group>
  );
}

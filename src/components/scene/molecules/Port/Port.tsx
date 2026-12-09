import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import type { Group, Mesh } from "three";
import { Solid } from "@/components/scene/atoms/Solid";
import { Block } from "@/components/scene/atoms/Block";
import { CargoContainer, CONTAINER } from "@/components/scene/atoms/CargoContainer";
import { CargoShip, DECK } from "@/components/scene/atoms/CargoShip";
import { CRANE_HEIGHT, PortCrane } from "@/components/scene/atoms/PortCrane";
import { Stage } from "@/components/scene/atoms/Stage";
import { material, unitBox } from "@/components/scene/lib/assets";
import { mix, smooth, windowProgress } from "@/components/scene/lib/motion";
import { palette } from "@/components/scene/lib/palette";
import { LEVELS } from "@/components/scene/lib/terrain";

const COLUMNS = [2.6, 3.9, 5.2];
const COLORS = [
  palette.orange,
  palette.blue,
  palette.leaf,
  palette.blue,
  palette.leaf,
  palette.orange,
];
const QUAY = 0.1;
const STACK_Z = 2.15;
const LIFT = 1.75;
const SHIP_BASE = LEVELS.water + DECK;

/** Pátio atrás do guindaste: [x, nível, cor]. */
const yard: [number, number, string][] = [
  [1.9, 0, palette.blue],
  [3.1, 0, palette.orange],
  [4.3, 0, palette.leaf],
  [5.5, 0, palette.blue],
  [1.9, 1, palette.leaf],
  [4.3, 1, palette.orange],
];

const slot = (index: number) => ({ x: COLUMNS[index % 3], level: Math.floor(index / 3) });

/** Cada contêiner sai do navio, cruza o cais e entra na pilha, no ritmo da rolagem. */
function pose(index: number, p: number) {
  const { level } = slot(index);
  const from = SHIP_BASE + (1 - level) * CONTAINER.height;
  const to = QUAY + level * CONTAINER.height;
  const up = smooth((p - 0.18) / 0.22);
  const across = smooth((p - 0.36) / 0.34);
  const down = smooth((p - 0.7) / 0.28);
  return { y: mix(mix(from, LIFT, up), to, down), z: mix(0, STACK_Z, across) };
}

export function Port() {
  const crane = useRef<Group>(null);
  const trolley = useRef<Group>(null);
  const cable = useRef<Mesh>(null);
  const cargo = useRef<(Group | null)[]>([]);
  const last = useRef(-1);

  useFrame(() => {
    const total = windowProgress(0.2, 0.16) * COLORS.length;
    if (total === last.current) return;
    last.current = total;

    cargo.current.forEach((group, index) => {
      if (!group) return;
      const { y, z } = pose(index, Math.min(1, Math.max(0, total - index)));
      group.position.set(slot(index).x, y, z);
    });

    const active = Math.min(COLORS.length - 1, Math.floor(total));
    const p = total - active;
    const approach = smooth(p / 0.18);
    const { y, z } = pose(active, p);
    const previousX = active > 0 ? slot(active - 1).x : slot(0).x;
    const trolleyZ = p < 0.18 && active > 0 ? mix(STACK_Z, 0, approach) : z;
    // O gancho solta a carga no fim e volta a descer sobre a próxima.
    const top = y + CONTAINER.height;
    const hook = p < 0.18 ? mix(LIFT + 0.6, top, approach) : p >= 1 ? LIFT + 0.6 : top;
    const ceiling = CRANE_HEIGHT - 0.06;
    crane.current?.position.setX(mix(previousX, slot(active).x, approach));
    trolley.current?.position.setZ(trolleyZ);
    if (cable.current) {
      cable.current.scale.y = ceiling - hook;
      cable.current.position.y = (ceiling + hook) / 2;
    }
  });

  return (
    <group>
      <Stage at={0.16} span={0.04} position={[3.9, 0, 2.35]}>
        <Solid castShadow={false}>
          <Block size={[5.6, QUAY, 2.8]} color={palette.concrete} />
          {[-1.1, 0.7].map((z) => (
            <Block
              key={z}
              size={[5.4, 0.03, 0.07]}
              at={[0, QUAY, z]}
              color={palette.steel}
              castShadow={false}
            />
          ))}
        </Solid>
      </Stage>
      {yard.map(([x, level, color], i) => (
        <Stage key={i} at={0.185 + i * 0.006} span={0.03} mode="drop">
          <group position={[x, QUAY + level * CONTAINER.height, 3.42]}>
            <CargoContainer color={color} />
          </group>
        </Stage>
      ))}
      <Stage at={0.165} span={0.04} position={[4, LEVELS.water, 0]}>
        <CargoShip />
      </Stage>
      <Stage at={0.175} span={0.03}>
        {COLORS.map((color, index) => (
          <group
            key={index}
            ref={(group) => {
              cargo.current[index] = group;
            }}
          >
            <CargoContainer color={color} />
          </group>
        ))}
      </Stage>
      <Stage at={0.17} span={0.04} position={[0, QUAY, 0]}>
        <PortCrane
          ref={crane}
          trolley={(group) => {
            trolley.current = group;
            if (group && cable.current) group.add(cable.current);
          }}
        />
        <mesh
          ref={cable}
          geometry={unitBox}
          material={material(palette.ink)}
          scale={[0.04, 1, 0.04]}
        />
      </Stage>
    </group>
  );
}

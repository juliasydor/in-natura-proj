import { useMemo } from "react";
import { QuadraticBezierCurve3, TubeGeometry, Vector3 } from "three";
import { Solid } from "@/components/scene/atoms/Solid";
import { Rod } from "@/components/scene/atoms/Rod";
import { SolarPanel } from "@/components/scene/atoms/SolarPanel";
import { Stage } from "@/components/scene/atoms/Stage";
import { TOWER_ARMS, TransmissionTower } from "@/components/scene/atoms/TransmissionTower";
import { Turbine } from "@/components/scene/atoms/Turbine";
import { material } from "@/components/scene/lib/assets";
import { palette } from "@/components/scene/lib/palette";

const LINE_Z = -2;
const towers = [1.1, 3.8, 6.5];

/** Um vão de cabo por par de torres, com a barriga no meio, dos dois lados. */
function cables() {
  return [1, -1].flatMap((side) =>
    TOWER_ARMS.flatMap((y, arm) => {
      const z = LINE_Z + side * (0.82 - arm * 0.17);
      return towers.slice(1).map((x, i) => {
        const from = new Vector3(towers[i], y, z);
        const to = new Vector3(x, y, z);
        const sag = new Vector3((towers[i] + x) / 2, y - 0.6, z);
        return new TubeGeometry(new QuadraticBezierCurve3(from, sag, to), 16, 0.014, 3);
      });
    }),
  );
}

const turbines: [number, number, number, number][] = [
  [1.3, 0.65, -5.6, 3.3],
  [3.2, 0, -4.2, 3.2],
  [6.2, 0, -3.3, 3.5],
];

/** Aerogeradores, linha de transmissão e usina solar. */
export function WindFarm() {
  const lines = useMemo(() => cables(), []);
  return (
    <group>
      <Stage at={0.345} span={0.04} position={[1.3, 0, -5.6]}>
        <Rod radius={1.4} top={0.55} height={0.65} segments={8} color={palette.leafLight} />
      </Stage>
      {turbines.map(([x, y, z, height], i) => (
        <Stage
          key={x}
          at={0.36 + i * 0.015}
          span={0.045}
          position={[x, y, z]}
          rotation={[0, Math.PI * 0.75, 0]}
        >
          <Turbine height={height} speed={1.1 + i * 0.25} />
        </Stage>
      ))}
      {towers.map((x, i) => (
        <Stage key={x} at={0.37 + i * 0.012} span={0.035} position={[x, 0, LINE_Z]}>
          <TransmissionTower />
        </Stage>
      ))}
      <Stage at={0.415} span={0.04} mode="stretch">
        <Solid>
          {lines.map((geometry, i) => (
            <mesh key={i} geometry={geometry} material={material(palette.asphalt)} />
          ))}
        </Solid>
      </Stage>
      {[3.9, 5.1, 6.3].flatMap((x, column) =>
        [-6.4, -5.5, -4.6].map((z, row) => (
          <Stage
            key={`${x}|${z}`}
            at={0.39 + (column + row) * 0.007}
            span={0.03}
            position={[x, 0, z]}
            rotation={[0, Math.PI, 0]}
          >
            <SolarPanel />
          </Stage>
        )),
      )}
    </group>
  );
}

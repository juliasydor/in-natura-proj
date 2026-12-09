import { Cloud } from "@/components/scene/atoms/Cloud";
import { TerrainSlab } from "@/components/scene/atoms/TerrainSlab";
import { ConstructionSite } from "@/components/scene/molecules/ConstructionSite";
import { Forest } from "@/components/scene/molecules/Forest";
import { Highway } from "@/components/scene/molecules/Highway";
import { IndustrialPlant } from "@/components/scene/molecules/IndustrialPlant";
import { Port } from "@/components/scene/molecules/Port";
import { WindFarm } from "@/components/scene/molecules/WindFarm";

/** O terreno e um conjunto de obras por quadrante, um para cada segmento. */
export function TerrainDiorama() {
  return (
    <group>
      <TerrainSlab />
      <Forest />
      <Highway />
      <Port />
      <WindFarm />
      <IndustrialPlant />
      <ConstructionSite />
      <Cloud y={6.2} z={-4.5} speed={0.016} offset={0.35} />
      <Cloud y={6.9} z={1.8} speed={0.012} offset={0.72} scale={1.1} />
      <Cloud y={5.8} z={-1} speed={0.014} offset={0.08} scale={0.8} />
    </group>
  );
}

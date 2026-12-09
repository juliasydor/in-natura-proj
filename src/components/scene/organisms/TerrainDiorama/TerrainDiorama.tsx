import { useEffect, useState } from "react";
import { Cloud } from "@/components/scene/atoms/Cloud";
import { TerrainSlab } from "@/components/scene/atoms/TerrainSlab";
import { Warmup } from "@/components/scene/atoms/Warmup";
import { ConstructionSite } from "@/components/scene/molecules/ConstructionSite";
import { Forest } from "@/components/scene/molecules/Forest";
import { Highway } from "@/components/scene/molecules/Highway";
import { IndustrialPlant } from "@/components/scene/molecules/IndustrialPlant";
import { Port } from "@/components/scene/molecules/Port";
import { WindFarm } from "@/components/scene/molecules/WindFarm";

function Sky() {
  return (
    <>
      <Cloud y={6.2} z={-4.5} speed={0.016} offset={0.35} />
      <Cloud y={6.9} z={1.8} speed={0.012} offset={0.72} scale={1.1} />
      <Cloud y={5.8} z={-1} speed={0.014} offset={0.08} scale={0.8} />
    </>
  );
}

/** O que a abertura mostra e, depois, as obras na ordem em que aparecem na história. */
const opening = [TerrainSlab, Forest, Sky];
const works = [Highway, Port, WindFarm, IndustrialPlant, ConstructionSite];
const parts = [...opening, ...works];
const PAUSE = 50;

type Props = { onReady: () => void };

/**
 * O terreno e um conjunto de obras por segmento, montados um a um para não travar a página
 * ao abrir. A cena começa quando a abertura está pronta; as obras chegam ainda escondidas.
 */
export function TerrainDiorama({ onReady }: Props) {
  const [mounted, setMounted] = useState(0);
  useEffect(() => {
    if (mounted === parts.length) return;
    const id = setTimeout(() => setMounted(mounted + 1), PAUSE);
    return () => clearTimeout(id);
  }, [mounted]);

  return (
    <group>
      {parts.slice(0, mounted).map((Part, index) => (
        <Part key={index} />
      ))}
      {mounted >= opening.length && <Warmup onReady={onReady} />}
    </group>
  );
}

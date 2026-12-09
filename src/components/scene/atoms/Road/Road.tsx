import { Solid } from "@/components/scene/atoms/Solid";
import { Block } from "@/components/scene/atoms/Block";
import { palette } from "@/components/scene/lib/palette";

type Props = { length: number; width?: number };

/** Pista com acostamento e faixas. Começa em x = 0 e segue para x negativo. */
export function Road({ length, width = 1.25 }: Props) {
  const dashes = Math.floor(length / 0.7);
  return (
    <Solid castShadow={false}>
      <Block
        size={[length, 0.03, width + 0.24]}
        at={[-length / 2, 0, 0]}
        color={palette.concrete}
        castShadow={false}
      />
      <Block
        size={[length, 0.05, width]}
        at={[-length / 2, 0, 0]}
        color={palette.asphalt}
        castShadow={false}
      />
      {Array.from({ length: dashes }, (_, i) => (
        <Block
          key={i}
          size={[0.34, 0.012, 0.05]}
          at={[-0.35 - i * 0.7, 0.05, 0]}
          color={palette.white}
          castShadow={false}
        />
      ))}
    </Solid>
  );
}

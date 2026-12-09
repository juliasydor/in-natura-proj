import { Solid } from "@/components/scene/atoms/Solid";
import { Block } from "@/components/scene/atoms/Block";

export const CONTAINER = { length: 1.1, height: 0.5, width: 0.52 };

type Props = { color: string };

/** Contêiner com as nervuras laterais; a base fica na origem. */
export function CargoContainer({ color }: Props) {
  const { length, height, width } = CONTAINER;
  return (
    <Solid>
      <Block size={[length, height, width]} color={color} />
      {[-0.4, -0.2, 0, 0.2, 0.4].map((x) => (
        <Block
          key={x}
          size={[0.05, height * 0.8, width + 0.04]}
          at={[x, height * 0.1, 0]}
          color={color}
          castShadow={false}
        />
      ))}
    </Solid>
  );
}

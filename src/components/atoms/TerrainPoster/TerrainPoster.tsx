import Image from "next/image";
import { cn } from "@/lib/cn";

type Props = { className?: string };

/** Imagem de reserva da cena 3D, capturada do próprio diorama. */
export function TerrainPoster({ className }: Props) {
  return (
    <Image
      src="/images/terreno-poster.webp"
      alt="Maquete de um terreno em corte, com rio, rodovia, porto, aerogeradores, indústria e prédio em construção"
      width={1600}
      height={1200}
      sizes="50vw"
      className={cn("size-full object-contain", className)}
    />
  );
}

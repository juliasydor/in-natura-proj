import { cn } from "@/lib/cn";

type Props = { className?: string };

/**
 * Esboço do terreno enquanto a cena 3D carrega. Os pontos são o bloco da cena projetado no
 * enquadramento de abertura do `CameraRig`, para a maquete surgir no mesmo lugar.
 */
export function TerrainSketch({ className }: Props) {
  return (
    <svg
      viewBox="-10 -7.6 20 15.2"
      aria-hidden="true"
      data-terrain-sketch
      className={cn("size-full", className)}
    >
      <polygon className="fill-green-100" points="-3.15,-4.8 8.85,-2.45 4.13,4.47 -9.82,1.06" />
      <polygon
        className="fill-sky-500/25"
        points="-6.87,-1.53 -5.78,-1.54 -4.85,-1.41 -4.16,-1.03 -3.48,-0.61 -2.55,-0.43 -1.43,-0.44 -0.39,-0.35 6.4,1.15 7.03,0.22 0.38,-1.21 -0.65,-1.26 -1.77,-1.23 -2.71,-1.38 -3.41,-1.75 -4.12,-2.09 -5.06,-2.19 -6.16,-2.15"
      />
      <polygon className="fill-earth-700/20" points="-9.82,1.06 4.13,4.47 4.01,7.47 -9.55,3.89" />
      <polygon className="fill-earth-700/30" points="4.13,4.47 8.85,-2.45 8.63,0.2 4.01,7.47" />
    </svg>
  );
}

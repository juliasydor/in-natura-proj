import { cn } from "@/lib/cn";

type Props = { className?: string };

/**
 * Esboço do terreno enquanto a cena 3D carrega. Os pontos são o bloco da cena projetado no
 * enquadramento de abertura do `CameraRig`, para a maquete surgir no mesmo lugar.
 */
export function TerrainSketch({ className }: Props) {
  return (
    <svg
      viewBox="-12.5 -9.5 25 19"
      aria-hidden="true"
      data-terrain-sketch
      className={cn("size-full", className)}
    >
      <polygon className="fill-green-100" points="-3.21,-4.88 8.91,-2.46 4.03,4.36 -9.73,1.05" />
      <polygon
        className="fill-sky-500/25"
        points="-6.89,-1.53 -5.93,-1.55 -5.06,-1.47 -4.40,-1.19 -3.84,-0.80 -3.16,-0.51 -2.27,-0.42 -1.29,-0.44 -0.39,-0.35 6.34,1.14 6.99,0.22 0.38,-1.21 -0.51,-1.27 -1.50,-1.23 -2.39,-1.29 -3.09,-1.55 -3.67,-1.90 -4.35,-2.15 -5.22,-2.20 -6.19,-2.17"
      />
      <polygon className="fill-earth-700/20" points="-9.73,1.05 4.03,4.36 3.93,7.32 -9.50,3.87" />
      <polygon className="fill-earth-700/30" points="4.03,4.36 8.91,-2.46 8.72,0.21 3.93,7.32" />
    </svg>
  );
}

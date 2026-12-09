import { useThree } from "@react-three/fiber";
import { useEffect } from "react";

type Props = { onReady: () => void };

/** Compila os shaders em segundo plano antes do primeiro quadro, para não travar a página. */
export function Warmup({ onReady }: Props) {
  const gl = useThree((state) => state.gl);
  const scene = useThree((state) => state.scene);
  const camera = useThree((state) => state.camera);

  useEffect(() => {
    let mounted = true;
    gl.compileAsync(scene, camera).finally(() => mounted && onReady());
    return () => {
      mounted = false;
    };
  }, [gl, scene, camera, onReady]);

  return null;
}

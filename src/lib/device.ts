type Env = {
  webgl: boolean;
  reducedMotion: boolean;
  touch: boolean;
  deviceMemory?: number;
  cores?: number;
};

/**
 * Núcleos sozinhos não bastam: o Safari do iPhone informa poucos por privacidade
 * e não informa memória.
 */
export function canRender3D({ webgl, reducedMotion, touch, deviceMemory, cores }: Env) {
  if (!webgl || reducedMotion) return false;
  if (!touch || deviceMemory === undefined) return true;
  return deviceMemory > 2 && !(deviceMemory <= 4 && cores !== undefined && cores <= 4);
}

function hasWebGL() {
  try {
    const gl = document.createElement("canvas").getContext("webgl2");
    gl?.getExtension("WEBGL_lose_context")?.loseContext();
    return Boolean(gl);
  } catch {
    return false;
  }
}

export function readEnv(): Env {
  return {
    webgl: hasWebGL(),
    reducedMotion: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    touch: window.matchMedia("(pointer: coarse)").matches,
    deviceMemory: (navigator as Navigator & { deviceMemory?: number }).deviceMemory,
    cores: navigator.hardwareConcurrency,
  };
}

import { useLayoutEffect, useRef, type ReactNode } from "react";
import { Mesh, MeshLambertMaterial, type Group } from "three";
import { mergeMeshes } from "@/components/scene/lib/merge";

const painted = new MeshLambertMaterial({ vertexColors: true, flatShading: true });

type Props = { children: ReactNode; castShadow?: boolean };

/**
 * Funde peças que nunca se movem entre si em uma malha só: um objeto inteiro custa uma
 * chamada de desenho. O que se anima fica fora, ou tem o próprio `Solid`.
 */
export function Solid({ children, castShadow = true }: Props) {
  const ref = useRef<Group>(null);

  useLayoutEffect(() => {
    const group = ref.current;
    if (!group) return;
    const parts = [...group.children];
    const mesh = new Mesh(mergeMeshes(group), painted);
    mesh.castShadow = castShadow;
    mesh.receiveShadow = true;
    group.clear().add(mesh);
    return () => {
      group.clear();
      if (parts.length) group.add(...parts);
      mesh.geometry.dispose();
    };
  }, [castShadow]);

  return <group ref={ref}>{children}</group>;
}

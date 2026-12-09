"use client";

import { animate, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";

type Props = { value: number; prefix?: string; className?: string };

const format = (value: number) => Math.round(value).toLocaleString("pt-BR");

/** O HTML já sai com o valor final; a contagem só acontece quando entra na tela. */
export function Counter({ value, prefix = "", className }: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || !inView || reduced) return;
    const controls = animate(0, value, {
      duration: 1.6,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (current) => {
        el.textContent = `${prefix}${format(current)}`;
      },
    });
    return () => {
      controls.stop();
      el.textContent = `${prefix}${format(value)}`;
    };
  }, [inView, prefix, reduced, value]);

  return (
    <span ref={ref} className={className}>
      {`${prefix}${format(value)}`}
    </span>
  );
}

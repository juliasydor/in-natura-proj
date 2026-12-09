"use client";

import { useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";

type Props = { value: number; prefix?: string; className?: string };

const DURATION = 1600;
/** Ponto de milhar à mão: `toLocaleString` trava a abertura da página no celular. */
const format = (value: number) => String(Math.round(value)).replace(/\B(?=(\d{3})+$)/g, ".");

/** O HTML já sai com o valor final; a contagem só acontece quando entra na tela. */
export function Counter({ value, prefix = "", className }: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || !inView || reduced) return;
    const start = performance.now();
    let frame = requestAnimationFrame(function count(now) {
      const left = Math.max(0, 1 - (now - start) / DURATION);
      el.textContent = `${prefix}${format(value * (1 - left ** 5))}`;
      if (left) frame = requestAnimationFrame(count);
    });
    return () => {
      cancelAnimationFrame(frame);
      el.textContent = `${prefix}${format(value)}`;
    };
  }, [inView, prefix, reduced, value]);

  return (
    <span ref={ref} className={className}>
      {`${prefix}${format(value)}`}
    </span>
  );
}

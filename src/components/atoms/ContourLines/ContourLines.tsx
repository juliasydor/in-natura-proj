"use client";

import { useInView } from "motion/react";
import { useRef } from "react";
import { cn } from "@/lib/cn";

type Props = { className?: string };

const rings = [
  "M-40-150C60-160 170-90 180 0s-90 160-190 150S-190 80-180-10-120-140-40-150Z",
  "M-30-118C50-126 140-70 146 0S72 126-8 118-150 62-144-8-96-112-30-118Z",
  "M-24-88C38-94 106-52 110 2S54 94-6 88-112 46-108-6-72-84-24-88Z",
  "M-16-60C26-64 72-34 74 2S36 64-4 60-76 30-72-4-48-58-16-60Z",
  "M-8-32C14-34 38-18 40 2S20 34-2 32-40 16-38-2-24-30-8-32Z",
  "M-120-190C40-215 250-120 240 10S80 220-60 200-290 90-270-30-200-180-120-190Z",
  "M-180-240C40-270 320-150 300 20S90 280-100 250-380 100-350-40-280-230-180-240Z",
  "M-230-290C40-330 400-190 375 25S110 350-130 310-480 130-440-50-350-280-230-290Z",
];

/** Curvas de nível que se desenham quando entram na tela. Cor herdada de `currentColor`. */
export function ContourLines({ className }: Props) {
  const ref = useRef<SVGSVGElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });
  return (
    <svg
      ref={ref}
      viewBox="-480 -340 960 680"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      data-drawn={inView}
      className={cn("contour pointer-events-none absolute", className)}
    >
      {rings.map((d, index) => (
        <path
          key={d}
          d={d}
          pathLength={1}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          style={{ transitionDelay: `${index * 80}ms` }}
        />
      ))}
    </svg>
  );
}

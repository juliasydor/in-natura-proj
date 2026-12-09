import Image from "next/image";
import { cn } from "@/lib/cn";

type Props = { className?: string; eager?: boolean };

export function Logo({ className, eager }: Props) {
  return (
    <Image
      src="/images/brand/logo.png"
      alt="In Natura Soluções Ambientais"
      width={755}
      height={278}
      sizes="160px"
      loading={eager ? "eager" : "lazy"}
      className={cn("h-11 w-auto", className)}
    />
  );
}

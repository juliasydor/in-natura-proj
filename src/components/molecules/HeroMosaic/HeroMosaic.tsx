import { BrandTile } from "@/components/atoms/BrandTile";
import { PhonePhoto } from "@/components/atoms/PhonePhoto";
import { cases } from "@/content/cases";
import { cn } from "@/lib/cn";

type Props = { className?: string };

const copel = cases.find((item) => item.id === "copel")!;
const ccr = cases.find((item) => item.id === "ccr")!;

const tile = "overflow-hidden rounded-[1.25rem]";
/** No celular o mosaico sangra pela direita da tela. */
const bleed = "max-sm:rounded-r-none";
const brand = "animate-[encaixar_.7s_var(--ease-out-soft)_both]";

/** Abertura do celular: trabalho de campo real entre os quadrados do logo. */
export function HeroMosaic({ className }: Props) {
  return (
    <div
      className={cn(
        "grid h-[clamp(11.5rem,30svh,17.5rem)] grid-cols-4 grid-rows-3 gap-2 max-sm:-mr-(--gutter) sm:h-[24rem] sm:gap-3",
        className,
      )}
    >
      <div className={cn(tile, "col-span-3 row-span-2")}>
        <PhonePhoto
          src={copel.image}
          alt={copel.imageAlt}
          width={1200}
          height={786}
          sizes="(min-width: 640px) 40vw, 75vw"
          main
          className="object-right"
        />
      </div>
      <BrandTile kind="ceu" className={cn(tile, bleed, brand, "[animation-delay:.15s]")} />
      <BrandTile kind="agua" className={cn(tile, bleed, brand, "[animation-delay:.27s]")} />
      <BrandTile kind="folha" className={cn(tile, brand, "[animation-delay:.39s]")} />
      <div className={cn(tile, bleed, "col-span-3")}>
        <PhonePhoto
          src={ccr.image}
          alt={ccr.imageAlt}
          width={1200}
          height={654}
          sizes="(min-width: 640px) 40vw, 75vw"
          className="object-[50%_62%]"
        />
      </div>
    </div>
  );
}

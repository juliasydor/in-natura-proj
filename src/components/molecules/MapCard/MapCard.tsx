import { MapPin } from "lucide-react";
import { Button } from "@/components/atoms/Button";
import { ContourLines } from "@/components/atoms/ContourLines";
import { site } from "@/content/site";

/** Cartão de mapa em curvas de nível, com o pino na sede. Sem iframe. */
export function MapCard() {
  return (
    <div className="relative isolate flex min-h-64 flex-col justify-end overflow-hidden rounded-3xl bg-green-50 p-5">
      <ContourLines className="inset-0 -z-10 size-full text-green-500/55" />
      <span className="absolute top-[42%] left-1/2 flex -translate-x-1/2 -translate-y-full flex-col items-center">
        <MapPin
          aria-hidden="true"
          className="size-12 fill-orange-500 text-green-900"
          strokeWidth={1.5}
        />
      </span>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <p className="rounded-lg bg-white px-3 py-2 font-mono text-label text-green-900">
          {site.coordinates}
        </p>
        <Button variant="primary" size="sm" href={site.mapsUrl} external>
          Abrir no Google Maps
        </Button>
      </div>
    </div>
  );
}

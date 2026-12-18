import { SITE } from "@/content/site";
import { cn } from "@/lib/utils";

/** Mapa embutido sem chave de API (OpenStreetMap) + endereço e rota. */
export function MapPanel({ className }: { className?: string | undefined }) {
  const { lat, lng } = SITE.coords;
  const bbox = `${lng - 0.012},${lat - 0.007},${lng + 0.012},${lat + 0.007}`;
  const src = `https://www.openstreetmap.org/export/embed.html?bbox=${encodeURIComponent(
    bbox,
  )}&layer=mapnik&marker=${lat},${lng}`;

  return (
    <div className={cn("border border-line bg-paper", className)}>
      <iframe
        title={`Mapa da localização do ${SITE.name}`}
        src={src}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="h-[22rem] w-full border-0"
      />

      <div className="flex flex-wrap items-start justify-between gap-4 border-t border-line p-5">
        <div>
          <p className="font-sans text-[0.6875rem] font-medium uppercase tracking-[0.18em] text-muted-foreground">
            Como chegar
          </p>
          <p className="mt-2 max-w-sm font-sans text-sm leading-relaxed text-foreground">
            {SITE.address}
          </p>
          <p className="mt-1 font-sans text-xs text-muted-foreground">
            CEP {SITE.cep} · Estacionamento no local
          </p>
        </div>

        <a
          href={SITE.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center border border-moss px-4 py-2 font-sans text-sm font-medium text-moss transition-colors hover:bg-moss hover:text-primary-foreground"
        >
          Abrir rota
        </a>
      </div>
    </div>
  );
}

import { Link } from "@tanstack/react-router";

import { HOURS, formatHours } from "@/content/hours";
import { SITE } from "@/content/site";
import { Container } from "@/components/site/Container";
import { ContourLines } from "@/components/site/ContourLines";
import { FishIcon } from "@/components/site/FishIcon";

const FOOTER_NAV = [
  { to: "/pesca", label: "Pesca e pesque-pague" },
  { to: "/cardapio", label: "Cardápio" },
  { to: "/eventos", label: "Eventos" },
  { to: "/contato", label: "Contato" },
] as const;

const blockLabel = "type-eyebrow font-mono text-brass";
const footerLink = "font-sans text-sm text-on-deep/75 transition-colors hover:text-brass";

export function SiteFooter() {
  return (
    <footer className="relative isolate overflow-hidden border-t border-line bg-moss-deep text-on-deep">
      <ContourLines className="absolute inset-0 -z-10 h-full w-full text-on-deep opacity-20" rings={7} />
      <Container className="grid gap-x-10 gap-y-12 py-14 md:grid-cols-2 lg:grid-cols-12 lg:py-16">
        <section className="lg:col-span-4" aria-label="Sobre o pesqueiro">
          <p className={blockLabel}>Caderno de campo · Campinas</p>
          <div className="mt-5 flex items-center gap-3 font-display text-2xl font-light">
            <FishIcon className="h-6 w-auto text-brass" />
            <span>{SITE.name}</span>
          </div>
          <p className="mt-4 max-w-sm font-sans text-sm leading-relaxed text-on-deep/75">{SITE.intro}</p>
          <p className="mt-4 font-mono text-xs leading-relaxed text-on-deep/60">{SITE.traditionLine}</p>
        </section>

        <section className="lg:col-span-3" aria-label="Endereço e mapa">
          <p className={blockLabel}>01 / Como chegar</p>
          <p className="mt-5 font-sans text-sm leading-relaxed text-on-deep/85">{SITE.address}</p>
          <p className="mt-2 font-mono text-xs text-on-deep/60">CEP {SITE.cep}</p>
          <a href={SITE.mapsUrl} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex border-b border-brass/60 pb-1 font-mono text-xs text-brass transition-colors hover:text-on-deep">
            Abrir mapa ↗
          </a>
        </section>

        <section className="lg:col-span-2" aria-label="Horários de funcionamento">
          <p className={blockLabel}>02 / Horários</p>
          <ul className="mt-5 space-y-2 font-mono text-xs tabular-nums text-on-deep/80">
            {HOURS.map((entry) => (
              <li key={entry.day} className="flex justify-between gap-3">
                <span>{entry.day.slice(0, 3)}</span>
                <span>{formatHours(entry)}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="lg:col-span-3" aria-label="Contato e navegação">
          <p className={blockLabel}>03 / Fale com a gente</p>
          <a href={SITE.phoneHref} className="mt-5 block font-mono text-sm text-on-deep transition-colors hover:text-brass">{SITE.phone}</a>
          <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" className={`${footerLink} mt-2 block`}>Instagram ↗</a>
          <a href={SITE.facebook} target="_blank" rel="noopener noreferrer" className={`${footerLink} mt-1 block`}>Facebook ↗</a>
          <nav aria-label="Navegação do rodapé" className="mt-6 grid grid-cols-2 gap-x-4 gap-y-2">
            {FOOTER_NAV.map((item) => (
              <Link key={item.to} to={item.to} className={footerLink}>{item.label}</Link>
            ))}
          </nav>
        </section>
      </Container>

      <div className="border-t border-on-deep/15">
        <Container className="grid gap-3 py-5 font-mono text-[0.625rem] leading-relaxed text-on-deep/60 md:grid-cols-2 md:items-start">
          <p>© {new Date().getFullYear()} {SITE.name}. {SITE.hoursNote}</p>
          <p className="md:text-right">{SITE.priceNote}</p>
        </Container>
      </div>
    </footer>
  );
}

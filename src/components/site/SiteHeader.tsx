import { useState } from "react";
import { Link } from "@tanstack/react-router";

import { WHATSAPP_MESSAGES } from "@/content/site";
import { FishIcon } from "@/components/site/FishIcon";
import { MagneticButton } from "@/components/site/MagneticButton";
import { WhatsAppButton } from "@/components/site/WhatsAppButton";

const NAV = [
  { to: "/", label: "Pesqueiro" },
  { to: "/pesca", label: "Pesca" },
  { to: "/cardapio", label: "Cardápio" },
  { to: "/eventos", label: "Eventos" },
  { to: "/galeria", label: "Galeria" },
  { to: "/contato", label: "Contato" },
] as const;

const linkStyle =
  "group relative py-2 font-sans text-sm font-medium text-muted-foreground transition-colors hover:text-foreground after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-brass after:transition-transform after:duration-300 hover:after:scale-x-100";

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-paper/95 backdrop-blur-sm">
      <div className="mx-auto flex w-full max-w-[84rem] items-center justify-between gap-4 px-[clamp(1.25rem,5vw,4rem)] py-3">
        <Link to="/" aria-label="Pesqueiro São Francisco — início" className="flex shrink-0 items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center border border-line bg-sand">
            <FishIcon className="h-5 w-auto text-clay" />
          </span>
          <span className="font-display text-lg leading-tight text-foreground">
            Pesqueiro
            <span className="mt-0.5 block font-mono text-[0.625rem] uppercase tracking-[0.18em] text-muted-foreground">
              São Francisco
            </span>
          </span>
        </Link>

        <nav aria-label="Navegação principal" className="hidden xl:block">
          <ul className="flex items-center gap-5 2xl:gap-7">
            {NAV.map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  activeOptions={{ exact: item.to === "/" }}
                  className={linkStyle}
                  activeProps={{ className: "text-clay after:scale-x-100" }}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <MagneticButton className="hidden sm:inline-flex">
            <WhatsAppButton message={WHATSAPP_MESSAGES.reserva} variant="clay" className="px-4 text-xs">
              Reservar pelo WhatsApp
            </WhatsAppButton>
          </MagneticButton>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            className="inline-flex min-h-11 min-w-11 items-center justify-center border border-line px-3 font-mono text-[0.625rem] uppercase tracking-[0.12em] text-foreground transition-colors hover:bg-sand xl:hidden"
          >
            {open ? "Fechar" : "Menu"}
          </button>
        </div>
      </div>

      <div
        id="menu-mobile"
        aria-hidden={!open}
        className={`grid overflow-hidden border-t border-line bg-paper transition-[grid-template-rows] duration-300 motion-reduce:transition-none xl:hidden ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr] border-t-0"}`}
      >
        <nav aria-label="Navegação móvel" className="min-h-0 overflow-hidden">
          <ul className="mx-auto flex w-full max-w-[84rem] flex-col px-[clamp(1.25rem,5vw,4rem)] py-2">
            {NAV.map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  activeOptions={{ exact: item.to === "/" }}
                  onClick={() => setOpen(false)}
                  className="block border-b border-dashed border-line py-3 font-sans text-base text-foreground last:border-b-0"
                  activeProps={{ className: "text-clay" }}
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li className="pt-3 sm:hidden">
              <WhatsAppButton message={WHATSAPP_MESSAGES.reserva} variant="clay" className="w-full">
                Reservar pelo WhatsApp
              </WhatsAppButton>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

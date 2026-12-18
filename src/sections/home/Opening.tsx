import { Link } from "@tanstack/react-router";

import { Container } from "@/components/site/Container";
import { ImageFrame } from "@/components/site/ImageFrame";
import { MagneticButton } from "@/components/site/MagneticButton";
import { MaskedLines } from "@/components/site/MaskedLines";
import { ParallaxLayer } from "@/components/site/ParallaxLayer";
import { SectionLabel } from "@/components/site/SectionLabel";
import { WhatsAppButton } from "@/components/site/WhatsAppButton";
import { IMG } from "@/content/images";
import { SITE, WHATSAPP_MESSAGES } from "@/content/site";

export function Opening() {
  return (
    <section className="relative isolate flex min-h-svh items-end overflow-hidden bg-moss-deep text-on-deep">
      <ParallaxLayer distance={48} className="absolute -inset-y-20 inset-x-0 -z-20">
        <ImageFrame
          src={IMG.heroLake}
          alt=""
          eager
          ratio="auto"
          className="kenburns h-full w-full"
        />
      </ParallaxLayer>

      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-moss-deep via-moss-deep/75 to-moss-deep/35" />

      <Container className="w-full pb-8 pt-40 md:pb-10 md:pt-48">
        <SectionLabel accent className="mb-8 [&_span:last-child]:text-on-deep">
          Pesqueiro São Francisco · Campinas
        </SectionLabel>

        <MaskedLines
          as="h1"
          lines={["O dia começa", "às seis."]}
          className="max-w-5xl font-display text-[clamp(3rem,9vw,8.5rem)] font-light leading-[0.92] tracking-[-0.045em] display-wonk"
        />

        <p className="mt-8 max-w-lg font-sans text-lead leading-relaxed">{SITE.intro}</p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <MagneticButton>
            <WhatsAppButton message={WHATSAPP_MESSAGES.reserva}>
              Planejar minha visita
            </WhatsAppButton>
          </MagneticButton>

          <MagneticButton>
            <Link
              to="/pesca"
              className="inline-flex min-h-11 items-center justify-center border border-on-deep/60 px-5 py-2.5 font-sans text-sm font-medium hover:bg-on-deep hover:text-moss-deep"
            >
              Conhecer a pesca
              <span aria-hidden="true" className="ml-3">↗</span>
            </Link>
          </MagneticButton>
        </div>

        <p className="mt-5 max-w-lg font-sans text-xs leading-relaxed">
          Abertura prevista às 6h nos dias de funcionamento. Quarta-feira fechado. {SITE.hoursNote}
        </p>

        <div className="mt-16 flex items-center justify-between gap-6 border-t border-on-deep/30 pt-5 md:mt-24">
          <span className="font-mono text-eyebrow uppercase tracking-[0.18em]">
            Pesca · comida caseira · natureza
          </span>
          <a href="#tempo-de-ficar" className="inline-flex min-h-11 shrink-0 items-center gap-3 font-mono text-data">
            Explore <span aria-hidden="true">↓</span>
          </a>
        </div>
      </Container>
    </section>
  );
}

import { createFileRoute } from "@tanstack/react-router";
import { Container } from "@/components/site/Container";
import { HoursPlate } from "@/components/site/HoursPlate";
import { MagneticButton } from "@/components/site/MagneticButton";
import { MapPanel } from "@/components/site/MapPanel";
import { PageHero } from "@/components/site/PageHero";
import { Section } from "@/components/site/Section";
import { SectionLabel } from "@/components/site/SectionLabel";
import { WhatsAppButton } from "@/components/site/WhatsAppButton";
import { IMG } from "@/content/images";
import { SITE, WHATSAPP_MESSAGES } from "@/content/site";

export const Route = createFileRoute("/contato")({
  head: () => ({ meta: [
    { title: "Contato e como chegar | Pesqueiro São Francisco" },
    { name: "description", content: "Telefone, WhatsApp, endereço e horário do Pesqueiro São Francisco em Campinas." },
    { property: "og:title", content: "Contato e como chegar | Pesqueiro São Francisco" },
    { property: "og:description", content: "Telefone, WhatsApp, endereço e horário de funcionamento." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: ContatoPage,
});

function ContatoPage() {
  return <>
    <PageHero eyebrow="Contato" title="A gente atende o telefone" lead="Dúvida sobre pesca, cardápio ou evento: uma ligação resolve." image={IMG.treesPath} alt="Caminho entre árvores no pesqueiro" index="05" />
    <Section tone="paper"><Container className="grid gap-10 md:grid-cols-2 md:items-center">
      <div className="space-y-8"><div><SectionLabel accent>Telefone</SectionLabel>
        <a href={SITE.phoneHref} className="mt-4 block break-words font-display text-[clamp(2rem,5vw,4rem)] leading-tight text-foreground hover:text-clay">{SITE.phone}</a></div>
        <MagneticButton className="inline-flex"><WhatsAppButton message={WHATSAPP_MESSAGES.reserva}>Chamar no WhatsApp</WhatsAppButton></MagneticButton>
      </div>
      <HoursPlate />
    </Container></Section>
    <Section tone="sand" className="border-t border-line"><Container><MapPanel /></Container></Section>
  </>;
}

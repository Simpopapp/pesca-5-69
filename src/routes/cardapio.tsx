import { createFileRoute } from "@tanstack/react-router";

import { Container } from "@/components/site/Container";
import { ImageFrame } from "@/components/site/ImageFrame";
import { MenuList } from "@/components/site/MenuList";
import { PageHero } from "@/components/site/PageHero";
import { Section } from "@/components/site/Section";
import { SectionLabel } from "@/components/site/SectionLabel";
import { WhatsAppButton } from "@/components/site/WhatsAppButton";
import { IMG } from "@/content/images";
import { MENU_NOTE, MENU_SECTIONS } from "@/content/menu";
import { SITE, WHATSAPP_MESSAGES } from "@/content/site";

export const Route = createFileRoute("/cardapio")({
  head: () => ({
    meta: [
      { title: "Cardápio | Pesqueiro São Francisco" },
      { name: "description", content: "Os pratos mais pedidos do Pesqueiro São Francisco: tilápia, pacu, frango a passarinho e comida caseira." },
      { property: "og:title", content: "Cardápio | Pesqueiro São Francisco" },
      { property: "og:description", content: "Tilápia, pacu, frango a passarinho e comida caseira feita no dia." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CardapioPage,
});

function CardapioPage() {
  return <>
    <PageHero eyebrow="Cardápio" title="Do lago para a mesa" lead="Peixe, porções e comida caseira para esticar a conversa. Conheça os itens citados por visitantes e confirme o cardápio do dia." image={IMG.tilapiaDish} alt="Prato de peixe frito com arroz e limão sobre mesa de madeira" index="02" />
    <Section id="cardapio" tone="paper">
      <Container>
        <SectionLabel accent index="01">À mesa, sem pressa</SectionLabel>
        <h2 className="display-wonk mt-6 font-display text-h2 leading-tight text-foreground">Sabores para dividir</h2>
        <p className="type-lead mt-5 max-w-2xl">Esta seleção vem de avaliações públicas, não de um cardápio oficial. Itens, preparos, acompanhamentos, bebidas e porções precisam ser confirmados com a equipe.</p>
        <MenuList sections={MENU_SECTIONS} className="mt-12" />
      </Container>
    </Section>
    <Section id="balcao" tone="sand">
      <Container className="grid items-center gap-10 md:grid-cols-2 lg:gap-16">
        <div className="grid gap-5">
          <ImageFrame src={IMG.grill} alt="Preparo de comida na brasa, com grelha em destaque" ratio="4 / 3" caption="REGISTRO 01 · NA BRASA" />
          <ImageFrame src={IMG.woodStove} alt="Fogão a lenha usado no preparo de comida caseira" ratio="4 / 3" caption="REGISTRO 02 · FOGÃO A LENHA" />
        </div>
        <div>
          <SectionLabel index="02">No ritmo da cozinha</SectionLabel>
          <h2 className="display-wonk mt-6 font-display text-h2 leading-tight text-foreground">No balcão do pesqueiro</h2>
          <p className="mt-6 leading-relaxed text-muted-foreground">A comida caseira faz parte das lembranças de quem visita. Entre uma pescaria e outra, a proposta é sentar à mesa e dar tempo à conversa.</p>
          <p className="mt-4 leading-relaxed text-muted-foreground">Antes de vir almoçar, confirme os pratos disponíveis, os valores e o horário da cozinha. Se tiver alergias ou restrições alimentares, pergunte sobre ingredientes e preparo antes de pedir.</p>
        </div>
      </Container>
    </Section>
    <Section id="confirmar-cardapio" tone="deep">
      <Container>
        <SectionLabel accent index="03">Confirme antes de vir</SectionLabel>
        <aside className="mt-7 border-l-2 border-clay bg-moss p-6 sm:p-8" aria-label="Disponibilidade do cardápio">
          <p className="font-mono text-data text-on-deep/75">NOTA DE CAMPO · CARDÁPIO</p>
          <p className="mt-4 text-lead leading-relaxed text-on-deep">{MENU_NOTE}</p>
        </aside>
        <h2 className="display-wonk mt-10 font-display text-h2 leading-tight text-on-deep">O que tem de bom hoje?</h2>
        <p className="mt-4 max-w-2xl leading-relaxed text-on-deep/80">Fale com a equipe para planejar seu almoço sem surpresas.</p>
        <div className="mt-8 flex flex-wrap items-center gap-6">
          <WhatsAppButton message={WHATSAPP_MESSAGES.cardapio}>Confirmar o cardápio do dia</WhatsAppButton>
          <a href={SITE.phoneHref} className="rounded-sm py-3 text-on-deep underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring">Ligar: {SITE.phone}</a>
        </div>
      </Container>
    </Section>
  </>;
}

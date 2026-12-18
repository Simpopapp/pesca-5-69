import { createFileRoute } from "@tanstack/react-router";

import { Container } from "@/components/site/Container";
import { FishIcon } from "@/components/site/FishIcon";
import { PageHero } from "@/components/site/PageHero";
import { Section } from "@/components/site/Section";
import { SectionLabel } from "@/components/site/SectionLabel";
import { WhatsAppButton } from "@/components/site/WhatsAppButton";
import { CompassIcon } from "@/components/site/icons/CompassIcon";
import { FloatIcon } from "@/components/site/icons/FloatIcon";
import { HookIcon } from "@/components/site/icons/HookIcon";
import { LeadIcon } from "@/components/site/icons/LeadIcon";
import { ReelIcon } from "@/components/site/icons/ReelIcon";
import { FAQ } from "@/content/faq";
import { IMG } from "@/content/images";
import { SITE, WHATSAPP_MESSAGES } from "@/content/site";
import { SPECIES, SPECIES_NOTE } from "@/content/species";

export const Route = createFileRoute("/pesca")({
  head: () => ({
    meta: [
      { title: "Pesque-pague | Pesqueiro São Francisco" },
      { name: "description", content: "Como funciona a pesca no Pesqueiro São Francisco: períodos, espécies do lago e o que confirmar antes de ir." },
      { property: "og:title", content: "Pesque-pague | Pesqueiro São Francisco" },
      { property: "og:description", content: "Períodos de pesca, espécies do lago e o que confirmar antes de sair de casa." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PescaPage,
});

function PescaPage() {
  const steps = [
    { title: "Chegar", text: "Antes de sair, confirme o funcionamento e a necessidade de reserva. Na chegada, converse com a equipe sobre as condições do dia.", Icon: CompassIcon },
    { title: "Escolher o período", text: "Consulte diária e meia-diária, horários de entrada e saída e o que está incluído. Os valores abaixo são apenas referência.", Icon: ReelIcon },
    { title: "Pescar e combinar a retirada", text: "Antes de lançar a linha, confirme as regras, quais peixes podem ser levados e se a retirada tem cobrança à parte.", Icon: HookIcon },
  ];
  const gear = [
    { label: "Chapéu e proteção solar", Icon: LeadIcon },
    { label: "Repelente", Icon: FloatIcon },
    { label: "Cadeira confortável", Icon: LeadIcon },
    { label: "Isca permitida pela equipe", Icon: FloatIcon },
  ];

  return <>
    <PageHero eyebrow="Pesque-pague" title="O peixe decide a hora" lead="Um dia à beira do lago começa sem pressa. Veja os períodos de referência e confirme as condições antes de vir." image={IMG.dock} alt="Pescador em pé na margem de um lago de pesca ao amanhecer" index="01" />
    <Section id="como-funciona" tone="paper">
      <Container>
        <SectionLabel accent index="01">Da chegada à última fisgada</SectionLabel>
        <h2 className="display-wonk mt-6 font-display text-h2 leading-tight text-foreground">Como funciona</h2>
        <ol className="mt-12 grid gap-8 md:grid-cols-3">
          {steps.map(({ title, text, Icon }, index) => <li key={title} className="border-t border-line pt-5">
            <div className="flex items-center justify-between"><span className="font-mono text-data text-brass">REG. 0{index + 1}</span><Icon className="h-8 w-8 text-moss" /></div>
            <h3 className="mt-7 font-display text-h3 text-foreground">{title}</h3>
            <p className="mt-4 leading-relaxed text-muted-foreground">{text}</p>
          </li>)}
        </ol>
      </Container>
    </Section>
    <Section id="especies" tone="sand">
      <Container>
        <SectionLabel index="02">Conheça a pescaria</SectionLabel>
        <h2 className="display-wonk mt-6 font-display text-h2 leading-tight text-foreground">Quem pode aparecer na linha</h2>
        <p className="type-lead mt-5 max-w-2xl">Espécies citadas em fontes públicas, ainda a confirmar com o pesqueiro. Não há garantia de captura ou disponibilidade.</p>
        <ul className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SPECIES.map((species, index) => <li key={species.name} className="border border-line bg-paper p-6 sm:p-7">
            <div className="flex items-center justify-between"><span className="font-mono text-data text-brass">ESP. 0{index + 1}</span><FishIcon className="h-7 w-14 text-moss" /></div>
            <h3 className="mt-6 font-display text-h3 text-foreground">{species.name}</h3>
          </li>)}
        </ul>
        <p className="mt-7 max-w-2xl text-sm leading-relaxed text-muted-foreground">Informação a confirmar: {SPECIES_NOTE}</p>
      </Container>
    </Section>
    <Section id="valores" tone="deep">
      <Container>
        <SectionLabel accent index="03">Planeje sua visita</SectionLabel>
        <h2 className="display-wonk mt-6 font-display text-h2 leading-tight text-on-deep">Valores de referência</h2>
        <p className="mt-5 max-w-2xl leading-relaxed text-on-deep/80">Estimativas de terceiros, não uma tabela oficial. Confirme duração de cada período, inclusões e eventuais cobranças extras.</p>
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {[['Diária', '100'], ['Meia-diária', '80']].map(([period, value], index) => <article key={period} className="border border-on-deep/25 bg-moss p-7 sm:p-9">
            <p className="font-mono text-data text-on-deep/75">PERÍODO 0{index + 1}</p>
            <h3 className="mt-5 font-display text-h3 text-on-deep">{period}</h3>
            <p className="type-figure mt-3">~R$ {value}</p>
            <p className="mt-5 border-t border-on-deep/25 pt-4 text-sm leading-relaxed text-on-deep">{SITE.priceNote}</p>
          </article>)}
        </div>
      </Container>
    </Section>
    <Section id="o-que-levar" tone="sand">
      <Container>
        <SectionLabel index="04">Na mochila</SectionLabel>
        <h2 className="display-wonk mt-6 font-display text-h2 leading-tight text-foreground">O que levar</h2>
        <p className="type-lead mt-5 max-w-2xl">Uma lista para preparar o dia. Confirme com a equipe as regras sobre equipamentos, cadeiras e iscas antes da visita.</p>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {gear.map(({ label, Icon }, index) => <li key={label} className="flex min-h-32 flex-col justify-between border border-line bg-paper p-5">
            <div className="flex items-center justify-between"><span className="font-mono text-data text-brass">KIT 0{index + 1}</span><Icon className="h-7 w-7 text-moss" /></div>
            <span className="mt-6 font-medium text-foreground">{label}</span>
          </li>)}
        </ul>
      </Container>
    </Section>
    <Section id="duvidas" tone="paper">
      <Container>
        <SectionLabel index="05">Antes de lançar a linha</SectionLabel>
        <h2 className="display-wonk mt-6 font-display text-h2 leading-tight text-foreground">Dúvidas de quem vem pescar</h2>
        <p className="mt-5 text-muted-foreground">Informações de referência: confirme as condições atuais com a equipe.</p>
        <div className="mt-9 border-t border-line">
          {FAQ.slice(0, 4).map((item, index) => <details key={item.q} className="border-b border-line py-2">
            <summary className="flex cursor-pointer list-none items-center gap-5 rounded-sm py-5 font-medium text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"><span className="font-mono text-data text-brass">D.0{index + 1}</span>{item.q}</summary>
            <p className="max-w-3xl pb-5 pl-12 leading-relaxed text-muted-foreground">{item.a}</p>
          </details>)}
        </div>
        <div className="mt-10 flex flex-wrap items-center gap-6">
          <WhatsAppButton message={WHATSAPP_MESSAGES.pesca}>Falar sobre pesca</WhatsAppButton>
          <a href={SITE.phoneHref} className="rounded-sm py-3 underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring">Ligar: {SITE.phone}</a>
        </div>
      </Container>
    </Section>
  </>;
}

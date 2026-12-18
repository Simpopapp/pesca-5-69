import { createFileRoute } from "@tanstack/react-router";
import { Container } from "@/components/site/Container";
import { HoursPlate } from "@/components/site/HoursPlate";
import { PageHero } from "@/components/site/PageHero";
import { Section } from "@/components/site/Section";
import { SectionLabel } from "@/components/site/SectionLabel";
import { WhatsAppButton } from "@/components/site/WhatsAppButton";
import { CastIcon } from "@/components/site/icons/CastIcon";
import { CompassIcon } from "@/components/site/icons/CompassIcon";
import { FloatIcon } from "@/components/site/icons/FloatIcon";
import { IMG } from "@/content/images";
import { WHATSAPP_MESSAGES } from "@/content/site";

export const Route = createFileRoute("/eventos")({
  head: () => ({ meta: [
    { title: "Eventos e confraternizações | Pesqueiro São Francisco" },
    { name: "description", content: "Aniversários, confraternizações e almoços de empresa no Pesqueiro São Francisco, em Campinas." },
    { property: "og:title", content: "Eventos e confraternizações | Pesqueiro São Francisco" },
    { property: "og:description", content: "Aniversários, confraternizações e almoços de empresa à beira do lago." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: EventosPage,
});

const occasions = [
  { title: "Aniversário", text: "Troque a correria por uma mesa, boa conversa e um dia perto da natureza.", span: "md:col-span-7" },
  { title: "Confraternização de empresa", text: "Um encontro fora da rotina, com tempo para conversar longe do escritório.", span: "md:col-span-5" },
  { title: "Almoço de família", text: "Junte gerações à mesa e deixe o domingo acontecer sem pressa.", span: "md:col-span-5" },
  { title: "Dia de pesca em grupo", text: "Combine a pescaria com os amigos. Consulte as condições para o grupo antes de vir.", span: "md:col-span-7" },
];
const preparations = [
  ["Mesas", "Combine a disposição e a disponibilidade para reunir o grupo."],
  ["Área coberta", "Consulte as opções de abrigo e o plano para dias de chuva."],
  ["Comida", "Converse sobre o cardápio, o serviço e as necessidades alimentares."],
  ["Espaço para o grupo", "Informe quantas pessoas vêm para confirmar o que pode ser organizado."],
];
const steps = [
  { title: "Conte a ideia", text: "Envie pelo WhatsApp a ocasião, a data desejada e a previsão de pessoas.", Icon: FloatIcon },
  { title: "Acerte os detalhes", text: "Consulte disponibilidade, estrutura, alimentação e valores diretamente com a equipe.", Icon: CompassIcon },
  { title: "Confirme com a equipe", text: "Finalize os combinados e as condições da reserva antes de convidar o grupo.", Icon: CastIcon },
];

function EventosPage() {
  return <>
    <PageHero eyebrow="Eventos" title="Seu grupo, nosso lago" lead="Aniversário, confraternização ou aquele domingo de empresa." image={IMG.dockBoat} alt="Barco junto ao píer do pesqueiro" index="03" />
    <Section tone="paper"><Container>
      <SectionLabel accent>Para que serve</SectionLabel>
      <h2 className="display-wonk mt-6 max-w-2xl font-display text-h2 leading-tight">Um bom motivo para reunir.</h2>
      <div className="mt-12 grid gap-5 md:grid-cols-12">
        {occasions.map((event, i) => <article key={event.title} className={`border border-line bg-sand p-7 sm:p-9 ${event.span}`}>
          <p aria-hidden="true" className="font-mono text-data text-brass">REG. 0{i + 1}</p>
          <h3 className="mt-7 font-display text-h3">{event.title}</h3>
          <p className="type-lead mt-4 max-w-lg">{event.text}</p>
        </article>)}
      </div>
    </Container></Section>
    <Section tone="sand" className="border-y border-line"><Container className="grid gap-12 md:grid-cols-2 md:items-start">
      <div><SectionLabel>O que a gente prepara</SectionLabel><h2 className="display-wonk mt-6 font-display text-h2 leading-tight">O encontro começa na conversa.</h2>
        <p className="type-lead mt-6 max-w-lg">Fale com a gente para saber o espaço disponível para o seu grupo. A estrutura e o atendimento devem ser confirmados para a data escolhida.</p></div>
      <dl className="divide-y divide-line border-y border-line">{preparations.map(([title, text]) => <div key={title} className="py-5"><dt className="font-display text-h3">{title}</dt><dd className="mt-2 leading-relaxed text-muted-foreground">{text}</dd></div>)}</dl>
    </Container></Section>
    <Section tone="water"><Container>
      <SectionLabel accent onDeep>Como reservar</SectionLabel><h2 className="display-wonk mt-6 font-display text-h2 text-on-deep">Três passos, sem complicar.</h2>
      <ol className="mt-12 grid gap-8 md:grid-cols-3">{steps.map(({ title, text, Icon }, i) => <li key={title} className="border-t border-line pt-6">
        <div className="flex items-center justify-between"><span className="font-mono text-data text-brass">0{i + 1} / 03</span><Icon className="h-7 w-7 text-clay" /></div>
        <h3 className="mt-5 font-display text-h3 text-on-deep">{title}</h3><p className="mt-3 leading-relaxed text-on-deep/80">{text}</p>
      </li>)}</ol>
    </Container></Section>
    <Section tone="sand" className="border-t border-line"><Container className="grid items-center gap-10 md:grid-cols-2">
      <div><SectionLabel>Vamos combinar?</SectionLabel><h2 className="display-wonk mt-6 font-display text-h2">Seu próximo encontro pode ser aqui.</h2>
        <p className="my-6 max-w-lg leading-relaxed text-muted-foreground">Os horários abaixo são de funcionamento do pesqueiro. Para eventos, confirme a data e os horários diretamente com a equipe. A mensagem inicia uma conversa; não garante uma reserva.</p>
        <WhatsAppButton message={WHATSAPP_MESSAGES.eventos}>Falar sobre eventos</WhatsAppButton></div>
      <HoursPlate />
    </Container></Section>
  </>;
}

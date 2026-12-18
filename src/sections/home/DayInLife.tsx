import { Container } from "@/components/site/Container";
import { ImageFrame } from "@/components/site/ImageFrame";
import { Reveal } from "@/components/site/Reveal";
import { Section } from "@/components/site/Section";
import { SectionLabel } from "@/components/site/SectionLabel";
import { WhatsAppButton } from "@/components/site/WhatsAppButton";
import { IMG } from "@/content/images";
import { SITE, WHATSAPP_MESSAGES } from "@/content/site";

const DAY_MILESTONES = [
  { time: "06:00", title: "Abertura da margem", description: "Chegar cedo e ver o dia ganhar luz junto ao lago." },
  { time: "09:00", title: "Primeira pescaria", description: "Encontrar seu canto, lançar a linha e deixar a pressa para depois." },
  { time: "12:00", title: "Almoço no restaurante", description: "Fazer uma pausa à mesa e compartilhar as histórias da manhã." },
  { time: "15:00", title: "Café e conversa", description: "Uma ideia para a tarde: prolongar a conversa. Consulte as opções do dia." },
  { time: "18:00", title: "Fechamento", description: "Recolher a tralha e levar para casa a vontade de voltar." },
] as const;

export function DayInLife() {
  return (
    <Section id="um-dia" tone="paper">
      <Container>
        <Reveal>
          <SectionLabel>Das 06:00 às 18:00</SectionLabel>
          <h2 className="display-wonk mt-6 max-w-3xl font-display text-h2 leading-[0.98] text-foreground">Um dia no pesqueiro.</h2>
          <p className="mt-6 max-w-xl font-sans text-lead leading-relaxed text-muted-foreground">Um roteiro para imaginar sua visita, não uma programação fixa. Aqui, a ideia é encontrar o seu ritmo.</p>
          <p className="mt-3 max-w-xl font-sans text-sm text-muted-foreground">Confirme os dias de abertura antes de vir. {SITE.hoursNote}</p>
        </Reveal>

        <div className="mt-12 grid gap-8 md:grid-cols-12 md:items-start md:gap-6">
          <ol className="grid gap-8 md:col-span-12 md:grid-cols-5 md:gap-6">
            {DAY_MILESTONES.map((milestone, index) => (
              <li key={milestone.time}>
                <Reveal delay={index * 90} className="h-full border-t border-line pt-5">
                  <p className="font-mono text-data tabular-nums text-clay">{milestone.time}</p>
                  <h3 className="mt-5 font-display text-h3 text-foreground">{milestone.title}</h3>
                  <p className="mt-3 font-sans text-sm leading-relaxed text-muted-foreground">{milestone.description}</p>
                </Reveal>
              </li>
            ))}
          </ol>
          <Reveal className="md:col-span-5">
            <ImageFrame src={IMG.handsRod} alt="Mãos segurando uma vara de pesca à beira do lago" ratio="4 / 3" />
          </Reveal>
          <Reveal delay={100} className="md:col-span-5 md:col-start-8">
            <ImageFrame src={IMG.coffeeTable} alt="Café servido sobre uma mesa durante a visita" ratio="4 / 3" />
          </Reveal>
        </div>

        <Reveal className="mt-12 flex flex-col items-start gap-5 border-t border-line pt-8 md:flex-row md:items-center md:justify-between">
          <p className="max-w-lg font-display text-2xl text-foreground">Deixe um dia livre. O resto começa com uma conversa.</p>
          <WhatsAppButton message={WHATSAPP_MESSAGES.reserva}>Planejar minha visita</WhatsAppButton>
        </Reveal>
      </Container>
    </Section>
  );
}

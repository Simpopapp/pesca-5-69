import { Container } from "@/components/site/Container";
import { Counter } from "@/components/site/Counter";
import { ImageFrame } from "@/components/site/ImageFrame";
import { Reveal } from "@/components/site/Reveal";
import { RippleLines } from "@/components/site/RippleLines";
import { Section } from "@/components/site/Section";
import { SectionLabel } from "@/components/site/SectionLabel";
import { IMG } from "@/content/images";

export function Thesis() {
  return (
    <Section id="tempo-de-ficar" tone="sand">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <RippleLines className="absolute -right-36 top-8 h-[34rem] w-[34rem] text-water/30 md:right-0" />
      </div>
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <Reveal>
              <SectionLabel accent>O luxo de não ter pressa</SectionLabel>
              <h2 className="display-wonk mt-8 max-w-5xl font-display text-h2 font-light leading-[1.05] tracking-[-0.035em]">
                Tem dia que pede menos agenda. Mais margem de lago.
              </h2>
              <p className="type-lead mt-6 max-w-2xl">
                Venha pela pescaria. Fique pela conversa, pela comida caseira e pelo prazer de
                passar o dia junto. Em Campinas, um convite para trocar a correria por tempo
                de verdade.
              </p>
            </Reveal>
          </div>
          <Reveal delay={100} className="lg:col-span-5">
            <ImageFrame
              src={IMG.morningMist}
              alt="Névoa suave sobre o lago nas primeiras horas da manhã"
              ratio="4 / 3"
              caption="Registro da manhã · lago"
            />
          </Reveal>
        </div>

        <dl className="mt-16 grid gap-10 border-t border-line pt-10 md:grid-cols-3 md:gap-12">
          <Reveal>
            <div>
              <dt className="font-mono text-data text-muted-foreground">De histórias à beira d’água</dt>
              <dd className="mt-3 max-w-xs font-display text-4xl font-light leading-tight text-moss">
                Mais de duas décadas
              </dd>
            </div>
          </Reveal>
          <Reveal delay={80}>
            <div>
              <dt className="font-mono text-data text-muted-foreground">Espécies mencionadas</dt>
              <dd className="type-figure mt-3"><Counter to={6} /></dd>
              <p className="mt-3 font-sans text-sm text-muted-foreground">
                Confirme a disponibilidade antes de vir.
              </p>
            </div>
          </Reveal>
          <Reveal delay={160}>
            <div>
              <dt className="font-mono text-data text-muted-foreground">Avaliação de referência</dt>
              <dd className="type-figure mt-3"><Counter to={4.5} decimals={1} /></dd>
              <p className="mt-3 font-sans text-sm text-muted-foreground">avaliações no Google</p>
              <p className="mt-2 font-sans text-sm text-muted-foreground">
                Nota aproximada de referência; pode mudar.
              </p>
            </div>
          </Reveal>
        </dl>
      </Container>
    </Section>
  );
}

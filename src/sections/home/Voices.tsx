import { Container } from "@/components/site/Container";
import { Counter } from "@/components/site/Counter";
import { ImageFrame } from "@/components/site/ImageFrame";
import { Reveal } from "@/components/site/Reveal";
import { Section } from "@/components/site/Section";
import { REPUTATION, REVIEWS } from "@/content/reviews";
import { IMG } from "@/content/images";

export function Voices() {
  return (
    <Section id="vozes" tone="deep">
      <Container>
        <div className="grid gap-12 md:grid-cols-12 md:gap-16">
          <Reveal className="md:col-span-5">
            <p className="type-eyebrow">Vozes da margem</p>
            <h2 className="mt-6 font-display text-h2 leading-tight">O que fica de um dia aqui.</h2>
            <p className="mt-8 flex items-baseline font-display text-on-deep">
              <Counter to={4.5} decimals={1} className="type-figure" />
              <span className="ml-2 font-sans text-base">/ 5</span>
            </p>
            <p className="mt-4 font-sans text-sm leading-relaxed">Google · {REPUTATION.googleCount}</p>
            <p className="mt-3 font-sans text-sm leading-relaxed">Facebook · {REPUTATION.facebookScore} {REPUTATION.facebookCount}</p>
            <ImageFrame src={IMG.childBank} alt="Crianças acompanhadas por um adulto na margem do lago" className="mt-8" ratio="4 / 3" />
          </Reveal>
          <div className="md:col-span-7">
            <p className="mb-6 font-sans text-sm leading-relaxed">Sínteses de temas recorrentes em avaliações públicas, não depoimentos literais nem falas atribuídas a pessoas.</p>
            <ul>
              {REVIEWS.map((review, index) => (
                <li key={review.quote} className="border-t border-on-deep/30 py-7">
                  <Reveal delay={index * 100}>
                    <p className="font-display text-h3 leading-snug">{review.quote}</p>
                    <p className="mt-4 font-mono text-data">{review.source}</p>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <p className="mt-12 border-t border-on-deep/30 pt-5 font-sans text-xs leading-relaxed">{REPUTATION.note}</p>
      </Container>
    </Section>
  );
}

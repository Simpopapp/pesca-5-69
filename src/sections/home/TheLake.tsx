import { Link } from "@tanstack/react-router";

import { Container } from "@/components/site/Container";
import { FishIcon } from "@/components/site/FishIcon";
import { HookDrop } from "@/components/site/HookDrop";
import { Marquee } from "@/components/site/Marquee";
import { Reveal } from "@/components/site/Reveal";
import { Section } from "@/components/site/Section";
import { SectionLabel } from "@/components/site/SectionLabel";
import { SPECIES, SPECIES_NOTE } from "@/content/species";

export function TheLake() {
  return (
    <Section id="o-lago" tone="paper">
      <HookDrop>
        <Container>
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:col-span-5">
            <Reveal>
              <SectionLabel accent index="01">À beira do lago</SectionLabel>
              <h2 className="display-wonk mt-8 font-display text-h2 font-light leading-[1.05] tracking-[-0.035em]">
                A próxima história<br />pode estar na linha.
              </h2>
              <p className="type-lead mt-6 max-w-md">
                Cada pescaria tem seu ritmo. Conheça as espécies mencionadas para o lago e
                converse com a equipe para preparar seu dia.
              </p>
              <p className="mt-6 max-w-md border-l-2 border-clay pl-4 font-sans text-sm leading-relaxed text-muted-foreground">
                {SPECIES_NOTE}
              </p>
              <Link to="/pesca" className="mt-8 inline-flex min-h-11 items-center gap-4 border-b border-moss font-sans text-sm font-medium text-moss">
                Como funciona a pescaria <span aria-hidden="true">↗</span>
              </Link>
            </Reveal>
          </div>

          <ul className="min-w-0 border-t border-line lg:col-span-6 lg:col-start-7">
            {SPECIES.map((species, index) => (
              <li key={species.name} className="border-b border-line">
                <Reveal delay={index * 80}>
                  <div className="flex items-start gap-4 py-7 md:gap-6">
                    <span className="register-col mt-1 font-mono text-data text-muted-foreground">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <FishIcon className="mt-2 h-7 w-10 shrink-0 text-moss" />
                    <div className="min-w-0">
                      <h3 className="break-words font-display text-h3 font-light leading-tight">{species.name}</h3>
                      <p className="mt-2 font-sans text-sm leading-relaxed text-muted-foreground">{species.note}</p>
                    </div>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </Container>

      <div aria-hidden="true" className="mt-16 border-y border-line py-6 md:mt-24">
        <Marquee
          className="text-moss"
          items={SPECIES.map((species) => (
            <span key={species.name} className="inline-flex items-center gap-8 px-4 font-display text-3xl font-light md:text-5xl">
              {species.name}<FishIcon className="h-6 w-10 shrink-0" />
            </span>
          ))}
        />
      </div>
      </HookDrop>
    </Section>
  );
}

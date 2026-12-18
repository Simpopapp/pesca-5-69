import { Link } from "@tanstack/react-router";
import { Container } from "@/components/site/Container";
import { ImageFrame } from "@/components/site/ImageFrame";
import { MaskedLines } from "@/components/site/MaskedLines";
import { Reveal } from "@/components/site/Reveal";
import { Section } from "@/components/site/Section";
import { SectionLabel } from "@/components/site/SectionLabel";
import { SERVICES } from "@/content/services";

export function Services() {
  return (
    <Section id="servicos" tone="deep">
      <Container>
        <div className="grid items-end gap-8 md:grid-cols-12">
          <div className="md:col-span-8">
            <SectionLabel>À sua maneira</SectionLabel>
            <MaskedLines lines={["Um lugar. Muitos jeitos", "de ficar."]} className="display-wonk mt-6 max-w-4xl font-display text-h2 leading-[0.98] text-on-deep" />
          </div>
          <p className="max-w-xl font-sans text-lead leading-relaxed text-on-deep/75 md:col-span-4 md:pb-2">
            Venha pela pescaria, fique para o almoço. Ou reúna quem faz o seu dia valer a pena.
          </p>
        </div>

        <div className="mt-14 grid gap-10 md:grid-cols-12 md:gap-x-8 md:gap-y-10">
          {SERVICES.map((service, index) => (
            <Reveal key={service.slug} delay={index * 90} className={index === 0 ? "md:col-span-7 md:row-span-2" : "md:col-span-5"}>
              <article className="group h-full">
                <Link to={service.to} className="block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brass">
                  <div className="overflow-hidden">
                    <ImageFrame src={service.image} alt={service.alt} ratio={index === 0 ? "5 / 4" : "16 / 7"} className="transition-transform duration-700 ease-out group-hover:scale-[1.025] motion-reduce:transition-none" />
                  </div>
                  <div className="mt-5 flex items-baseline gap-4">
                    <span className="font-mono text-data tabular-nums text-brass">{service.index}</span>
                    <h3 className="font-display text-h3 text-on-deep">{service.title}</h3>
                  </div>
                  <p className="mt-3 max-w-lg font-sans leading-relaxed text-on-deep/75">{service.blurb}</p>
                  <span className="mt-4 inline-flex min-h-11 items-center gap-3 font-sans text-sm font-medium text-brass underline underline-offset-8">
                    {service.cta}<span aria-hidden="true">↗</span>
                  </span>
                </Link>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}

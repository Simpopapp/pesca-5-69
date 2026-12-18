import { Link } from "@tanstack/react-router";
import { AmbientVideo } from "@/components/site/AmbientVideo";
import { Container } from "@/components/site/Container";
import { MenuList } from "@/components/site/MenuList";
import { Reveal } from "@/components/site/Reveal";
import { Section } from "@/components/site/Section";
import { SectionLabel } from "@/components/site/SectionLabel";
import { IMG } from "@/content/images";
import { MENU_SECTIONS } from "@/content/menu";

export function MenuHighlight() {
  return (
    <Section id="sabores" tone="sand">
      <Container>
        <div className="grid items-start gap-12 md:grid-cols-12 md:gap-10">
          <Reveal className="md:col-span-5">
            <SectionLabel accent>Da água à mesa</SectionLabel>
            <h2 className="display-wonk mt-6 font-display text-h2 leading-[0.98] text-foreground">A melhor pausa é para o almoço.</h2>
            <p className="mt-6 font-sans text-lead leading-relaxed text-muted-foreground">Peixe, comida caseira e porções para compartilhar. Conheça alguns dos sabores lembrados por quem já veio.</p>
            <AmbientVideo
              poster={IMG.woodStove}
              alt="Fogão a lenha usado no preparo de comida caseira"
              className="mt-8"
              ratio="4 / 5"
              caption="Imagem ilustrativa. Consulte a apresentação e a disponibilidade do dia."
            />
            <Link to="/cardapio" className="mt-5 inline-flex min-h-11 items-center gap-3 font-sans text-sm font-medium text-moss underline underline-offset-8 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-moss">
              Conhecer o cardápio<span aria-hidden="true">↗</span>
            </Link>
          </Reveal>
          <MenuList sections={MENU_SECTIONS} className="md:col-span-7" />
        </div>
      </Container>
    </Section>
  );
}

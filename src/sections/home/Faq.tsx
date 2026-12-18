import { Container } from "@/components/site/Container";
import { Section } from "@/components/site/Section";
import { SectionLabel } from "@/components/site/SectionLabel";
import { WhatsAppButton } from "@/components/site/WhatsAppButton";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { FAQ } from "@/content/faq";
import { SITE, WHATSAPP_MESSAGES } from "@/content/site";

export function Faq() {
  return (
    <Section id="duvidas" tone="paper">
      <Container>
        <div className="grid gap-10 md:grid-cols-12 md:gap-16">
          <div className="md:col-span-4">
            <SectionLabel accent>Antes de vir</SectionLabel>
            <h2 className="mt-6 font-display text-h2 leading-tight text-foreground">Menos dúvidas.<br />Mais tempo lá fora.</h2>
            <p className="mt-5 font-sans text-sm leading-relaxed text-muted-foreground">Planeje o dia com calma. Regras, valores e disponibilidade devem ser confirmados com a equipe.</p>
          </div>
          <div className="min-w-0 md:col-span-8">
            <Accordion type="single" collapsible className="border-t border-line">
              {FAQ.map((item, index) => (
                <AccordionItem key={item.q} value={`faq-${index}`} className="border-line">
                  <AccordionTrigger className="min-h-11 gap-6 py-6 font-display text-xl font-normal leading-snug text-foreground motion-reduce:transition-none [&>svg]:motion-reduce:transition-none">
                    <span className="flex items-baseline gap-4 text-left"><span className="font-mono text-data text-clay">0{index + 1}</span>{item.q}</span>
                  </AccordionTrigger>
                  <AccordionContent className="max-w-2xl pr-8 pb-6 font-sans text-base leading-relaxed text-muted-foreground">{item.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
              <p className="w-full font-sans text-sm text-muted-foreground">Ficou alguma dúvida? Fale com a equipe.</p>
              <a href={SITE.phoneHref} className="inline-flex min-h-11 items-center font-sans text-sm font-medium text-moss underline underline-offset-4">{SITE.phone}</a>
              <WhatsAppButton message={WHATSAPP_MESSAGES.geral} variant="outline">Tirar uma dúvida</WhatsAppButton>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}

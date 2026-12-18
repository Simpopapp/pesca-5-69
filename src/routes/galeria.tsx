import { createFileRoute } from "@tanstack/react-router";
import { Container } from "@/components/site/Container";
import { ImageFrame } from "@/components/site/ImageFrame";
import { PageHero } from "@/components/site/PageHero";
import { Section } from "@/components/site/Section";
import { SectionLabel } from "@/components/site/SectionLabel";
import { WhatsAppButton } from "@/components/site/WhatsAppButton";
import { GALLERY, GALLERY_NOTE } from "@/content/gallery";
import { IMG } from "@/content/images";
import { WHATSAPP_MESSAGES } from "@/content/site";

export const Route = createFileRoute("/galeria")({
  head: () => ({ meta: [
    { title: "Galeria | Pesqueiro São Francisco" },
    { name: "description", content: "Fotos do Pesqueiro São Francisco: lago, margem, mesa e o fim de tarde na Chácara São Rafael." },
    { property: "og:title", content: "Galeria | Pesqueiro São Francisco" },
    { property: "og:description", content: "Lago, margem, mesa e o fim de tarde no pesqueiro." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: GaleriaPage,
});

function GaleriaPage() {
  return <>
    <PageHero eyebrow="Galeria" title="Um dia inteiro de imagem" lead="O pesqueiro visto de perto, da primeira linha lançada ao último copo." image={IMG.gallery5} alt="Área externa do pesqueiro com quiosques e árvores ao entardecer" index="04" />
    <Section tone="paper"><Container>
      <SectionLabel accent>Entre a margem e a mesa</SectionLabel><h2 className="display-wonk mt-6 font-display text-h2 leading-tight">Cada canto, uma pausa.</h2>
      <p className="type-lead mt-5 max-w-2xl">Um passeio visual pelo clima que inspira este lugar. As imagens são referências; veja a nota abaixo antes de planejar sua visita.</p>
      <div className="mt-12 grid grid-cols-1 items-start gap-x-6 gap-y-12 md:grid-cols-12">{GALLERY.map((item, index) => <figure key={item.src} className={`min-w-0 ${item.span}`}>
        <ImageFrame src={item.src} alt={item.alt} eager={index === 0} ratio={index === 1 ? "4 / 5" : index === 3 ? "1 / 1" : "4 / 3"} />
        <figcaption className="mt-4 flex items-baseline gap-3 border-t border-line pt-3"><span aria-hidden="true" className="shrink-0 font-mono text-data text-clay">{String(index + 1).padStart(2, "0")}</span><span className="min-w-0 break-words font-mono text-data text-foreground">{item.caption}</span></figcaption>
      </figure>)}</div>
    </Container></Section>
    <Section tone="sand" className="border-y border-line"><Container>
      <SectionLabel>Fora da galeria</SectionLabel><h2 className="display-wonk mt-6 font-display text-h2 leading-tight">O dia também tem outros sabores.</h2>
      <p className="type-lead mt-5 max-w-2xl">Música ao vivo e encontros especiais podem fazer parte da programação. Consulte a equipe para saber o que está previsto para a sua visita.</p>
      <div className="mt-10 grid gap-8 md:grid-cols-2"><figure><ImageFrame src={IMG.liveMusic} alt="Cena de referência de música ao vivo em um ambiente de lazer" ratio="4 / 3" /><figcaption className="mt-4 font-display text-h3">Música e boa companhia — consulte a programação.</figcaption></figure>
        <figure><ImageFrame src={IMG.grill} alt="Cena de referência de comida preparada na grelha" ratio="4 / 3" /><figcaption className="mt-4 font-display text-h3">O sabor do encontro — consulte o cardápio disponível.</figcaption></figure></div>
      <p role="note" className="mt-10 border-l-2 border-moss pl-5 text-data leading-relaxed text-muted-foreground">{GALLERY_NOTE}</p>
    </Container></Section>
    <Section tone="deep"><Container>
      <SectionLabel accent onDeep>Da imagem para o passeio</SectionLabel><h2 className="display-wonk mt-6 font-display text-h2 text-on-deep">Quer conhecer de perto?</h2>
      <p className="my-6 max-w-xl leading-relaxed text-on-deep/80">Tire suas dúvidas e confirme as condições para o dia da visita diretamente com o pesqueiro.</p>
      <WhatsAppButton message={WHATSAPP_MESSAGES.geral}>Falar com o pesqueiro</WhatsAppButton>
    </Container></Section>
  </>;
}

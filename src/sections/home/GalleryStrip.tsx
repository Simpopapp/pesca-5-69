import { Container } from "@/components/site/Container";
import { ImageFrame } from "@/components/site/ImageFrame";
import { MaskedLines } from "@/components/site/MaskedLines";
import { Reveal } from "@/components/site/Reveal";
import { RippleLines } from "@/components/site/RippleLines";
import { Section } from "@/components/site/Section";
import { SectionLabel } from "@/components/site/SectionLabel";
import { GALLERY, GALLERY_NOTE } from "@/content/gallery";

export function GalleryStrip() {
  return (
    <Section id="galeria" tone="water" className="relative overflow-hidden">
      <RippleLines className="pointer-events-none absolute inset-0 opacity-30" rings={5} />
      <Container className="relative">
        <Reveal>
          <SectionLabel accent onDeep>Um olhar por aqui</SectionLabel>
          <MaskedLines
            lines={["Tem dias que pedem", "margem."]}
            as="h2"
            className="mt-6 max-w-3xl font-display text-h1 leading-tight text-on-deep"
          />
        </Reveal>
        <div className="mt-12 grid grid-cols-12 items-start gap-x-6 gap-y-10">
          {GALLERY.map((item, index) => (
            <Reveal key={item.src} delay={index * 60} className={`col-span-12 ${item.span}`}>
              <figure>
                <ImageFrame src={item.src} alt={item.alt} eager={index === 0} ratio={index === 0 ? "7 / 5" : index === 1 ? "5 / 4" : "4 / 3"} />
                <figcaption className="mt-3 font-mono text-data text-on-deep">
                  <span aria-hidden="true" className="mr-3 text-clay">0{index + 1}</span>{item.caption}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
        <p className="mt-10 border-t border-on-deep/25 pt-5 font-sans text-sm leading-relaxed text-on-deep/75">{GALLERY_NOTE}</p>
      </Container>
    </Section>
  );
}

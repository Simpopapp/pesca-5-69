import { Container } from "@/components/site/Container";
import { ContourLines } from "@/components/site/ContourLines";
import { ImageFrame } from "@/components/site/ImageFrame";
import { MaskedLines } from "@/components/site/MaskedLines";
import { SectionLabel } from "@/components/site/SectionLabel";

/** Abertura padrão das rotas internas. */
export function PageHero({
  eyebrow,
  title,
  lead,
  image,
  alt,
  index,
}: {
  eyebrow: string;
  title: string;
  lead: string;
  image: string;
  alt: string;
  index?: string | undefined;
}) {
  return (
    <header className="relative isolate overflow-hidden border-b border-line bg-sand">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <ContourLines className="h-full w-full text-line" rings={6} />
      </div>

      <Container className="grid gap-10 py-[clamp(3rem,6vw,5.5rem)] md:grid-cols-12 md:items-end">
        <div className="md:col-span-7">
          <SectionLabel accent index={index}>
            {eyebrow}
          </SectionLabel>
          <MaskedLines
            as="h1"
            lines={[title]}
            className="display-wonk mt-6 font-display text-[clamp(2.5rem,6.5vw,5.5rem)] font-light leading-[0.95] tracking-[-0.03em] text-foreground"
          />
          <p className="type-lead mt-6 max-w-xl">{lead}</p>
        </div>

        <div className="md:col-span-5">
          <ImageFrame src={image} alt={alt} ratio="4 / 3" eager />
        </div>
      </Container>
    </header>
  );
}

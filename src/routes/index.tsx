import { createFileRoute } from "@tanstack/react-router";

import { DayInLife } from "@/sections/home/DayInLife";
import { Faq } from "@/sections/home/Faq";
import { GalleryStrip } from "@/sections/home/GalleryStrip";
import { MenuHighlight } from "@/sections/home/MenuHighlight";
import { Opening } from "@/sections/home/Opening";
import { Services } from "@/sections/home/Services";
import { TheLake } from "@/sections/home/TheLake";
import { Thesis } from "@/sections/home/Thesis";
import { Visit } from "@/sections/home/Visit";
import { Voices } from "@/sections/home/Voices";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      {
        title:
          "Pesqueiro São Francisco | Pesque-pague, comida caseira e lazer em Campinas",
      },
      {
        name: "description",
        content:
          "Lago com tambaqui, tilápia, pacu e pintado, restaurante de comida caseira, estacionamento e música ao vivo na Chácara São Rafael. Veja horários, valores de referência e como chegar.",
      },
      {
        property: "og:title",
        content: "Pesqueiro São Francisco | Pesque-pague em Campinas",
      },
      {
        property: "og:description",
        content:
          "Pesca, comida caseira e tempo de sobra. Confira espécies, cardápio, horários e como chegar.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <Opening />
      <Thesis />
      <TheLake />
      <Services />
      <MenuHighlight />
      <DayInLife />
      <GalleryStrip />
      <Voices />
      <Visit />
      <Faq />
    </>
  );
}

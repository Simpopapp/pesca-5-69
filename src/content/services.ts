import { IMG } from "./images";

export type Service = {
  slug: "pesca" | "comida" | "eventos";
  index: string;
  title: string;
  blurb: string;
  image: string;
  alt: string;
  to: "/pesca" | "/cardapio" | "/eventos";
  cta: string;
};

export const SERVICES: Service[] = [
  {
    slug: "pesca",
    index: "01",
    title: "Pesque-pague",
    blurb:
      "Lagos com peixe de verdade, cobrança por período e a liberdade de ficar até a hora que o peixe quiser.",
    image: IMG.dock,
    alt: "Pescador em pé na margem de um lago de pesca ao amanhecer",
    to: "/pesca",
    cta: "Ver como funciona",
  },
  {
    slug: "comida",
    index: "02",
    title: "Comida caseira",
    blurb:
      "Tilápia, pacu, frango a passarinho e torresmo de rolo. O que sai do lago e do fogão, servido na hora.",
    image: IMG.tilapiaDish,
    alt: "Prato de peixe frito com arroz e limão sobre mesa de madeira",
    to: "/cardapio",
    cta: "Ver o cardápio",
  },
  {
    slug: "eventos",
    index: "03",
    title: "Eventos e grupos",
    blurb:
      "Aniversário, confraternização ou aquele domingo de empresa. A gente monta o espaço, você leva a conversa.",
    image: IMG.eventTable,
    alt: "Mesa longa ao ar livre posta para um almoço de grupo embaixo de árvores",
    to: "/eventos",
    cta: "Falar sobre eventos",
  },
];

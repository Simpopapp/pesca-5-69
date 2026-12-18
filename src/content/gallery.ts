import { IMG } from "./images";

export type GalleryItem = {
  src: string;
  alt: string;
  caption: string;
  /** Coluna que o item ocupa na grade de 12. */
  span: string;
};

export const HERO_IMAGE = {
  src: IMG.heroLake,
  alt: "Vista ampla de um lago de pesca ao amanhecer, com margem arborizada e névoa sobre a água",
};

export const GALLERY: GalleryItem[] = [
  {
    src: IMG.gallery1,
    alt: "Margem de terra com cadeiras de pesca alinhadas à beira do lago",
    caption: "A margem antes das seis",
    span: "md:col-span-7",
  },
  {
    src: IMG.gallery2,
    alt: "Caniço com linha esticada sobre a superfície do lago",
    caption: "A espera é parte do peixe",
    span: "md:col-span-5",
  },
  {
    src: IMG.gallery3,
    alt: "Mesa de madeira com prato de peixe frito, limão e cerveja gelada",
    caption: "Almoço na sombra",
    span: "md:col-span-4",
  },
  {
    src: IMG.gallery4,
    alt: "Família com crianças caminhando por um caminho de terra entre árvores",
    caption: "Domingo de família",
    span: "md:col-span-4",
  },
  {
    src: IMG.gallery5,
    alt: "Área externa do pesqueiro com quiosques e árvores ao entardecer",
    caption: "Fim de tarde no pesqueiro",
    span: "md:col-span-4",
  },
];

export const GALLERY_NOTE =
  "Imagens de referência do espaço. As fotos oficiais do pesqueiro substituem estas na publicação.";

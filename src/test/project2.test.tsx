import { existsSync } from "node:fs";
import { resolve } from "node:path";

import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { Counter } from "@/components/site/Counter";
import { SectionLabel } from "@/components/site/SectionLabel";
import { FAQ } from "@/content/faq";
import { GALLERY, GALLERY_NOTE } from "@/content/gallery";
import { IMG } from "@/content/images";
import { MENU_SECTIONS, MENU_NOTE } from "@/content/menu";
import { SPECIES, SPECIES_NOTE } from "@/content/species";
import { SITE } from "@/content/site";
import { cn } from "@/lib/utils";

/**
 * Invariantes do project2: mais imagens ilustrativas, estrutura narrativa
 * congelada, ressalvas obrigatórias e a escala tipográfica própria intacta.
 */

const NEW_IMAGE_KEYS = [
  "morningMist",
  "handsRod",
  "woodStove",
  "childBank",
  "sunsetWater",
  "coffeeTable",
  "dockBoat",
  "treesPath",
] as const;

describe("Imagens ilustrativas do project2", () => {
  it("tem as oito imagens novas nos caminhos combinados", () => {
    expect(IMG.morningMist).toBe("/img/morning-mist.jpg");
    expect(IMG.handsRod).toBe("/img/hands-rod.jpg");
    expect(IMG.woodStove).toBe("/img/wood-stove.jpg");
    expect(IMG.childBank).toBe("/img/child-bank.jpg");
    expect(IMG.sunsetWater).toBe("/img/sunset-water.jpg");
    expect(IMG.coffeeTable).toBe("/img/coffee-table.jpg");
    expect(IMG.dockBoat).toBe("/img/dock-boat.jpg");
    expect(IMG.treesPath).toBe("/img/trees-path.jpg");
  });

  it("não repete nenhum caminho de imagem", () => {
    const paths = Object.values(IMG);
    expect(new Set(paths).size).toBe(paths.length);
  });

  it("todo caminho de IMG aponta para um arquivo que existe em public/img", () => {
    const missing = Object.entries(IMG)
      .filter(([, path]) => !existsSync(resolve(process.cwd(), "public", path.slice(1))))
      .map(([key, path]) => `${key} -> ${path}`);

    expect(missing).toEqual([]);
  });

  it("as oito chaves novas estão todas presentes em IMG", () => {
    for (const key of NEW_IMAGE_KEYS) {
      expect(IMG).toHaveProperty(key);
    }
  });
});

describe("Escala tipográfica própria", () => {
  it("mantém o tamanho de fonte próprio junto de uma cor de texto", () => {
    const merged = cn("text-h2", "text-foreground");

    expect(merged).toContain("text-h2");
    expect(merged).toContain("text-foreground");
  });

  it("mantém text-h1 junto de text-on-deep", () => {
    const merged = cn("text-h1", "text-on-deep");

    expect(merged).toContain("text-h1");
    expect(merged).toContain("text-on-deep");
  });

  it("ainda descarta um tamanho de fonte duplicado", () => {
    const merged = cn("text-h2", "text-h3");

    expect(merged).not.toContain("text-h2");
    expect(merged).toContain("text-h3");
  });
});

describe("Componentes de movimento", () => {
  it("Counter entrega o valor final já no markup, sem esperar o navegador", () => {
    const markup = renderToStaticMarkup(<Counter to={4.5} decimals={1} />);

    expect(markup).toContain("4,5");
  });

  it("Counter formata inteiro sem casas decimais", () => {
    const markup = renderToStaticMarkup(<Counter to={6} />);

    expect(markup).toContain("6");
    expect(markup).not.toContain("6,0");
  });
});

describe("Rótulo de seção sobre banda escura", () => {
  it("usa a tinta clara quando onDeep está ativo", () => {
    const markup = renderToStaticMarkup(<SectionLabel onDeep>Como reservar</SectionLabel>);

    expect(markup).toContain("text-on-deep/70");
    expect(markup).not.toContain("text-muted-foreground");
  });

  it("mantém a tinta padrão fora das bandas escuras", () => {
    const markup = renderToStaticMarkup(<SectionLabel>Como reservar</SectionLabel>);

    expect(markup).toContain("text-muted-foreground");
    expect(markup).not.toContain("text-on-deep/70");
  });
});

describe("Estrutura narrativa congelada", () => {
  it("mantém as seis espécies, as oito perguntas e os cinco itens de galeria", () => {
    expect(SPECIES).toHaveLength(6);
    expect(FAQ).toHaveLength(8);
    expect(GALLERY).toHaveLength(5);
  });

  it("mantém as três seções do cardápio com quatro itens cada", () => {
    expect(MENU_SECTIONS).toHaveLength(3);
    for (const section of MENU_SECTIONS) {
      expect(section.items).toHaveLength(4);
    }
  });
});

describe("Ressalvas obrigatórias", () => {
  it("cada ressalva continua com a sua palavra-chave", () => {
    expect(SITE.priceNote).toContain("referência");
    expect(SITE.hoursNote).toContain("sujeitos a altera");
    expect(SPECIES_NOTE).toContain("confirme");
    expect(MENU_NOTE).toContain("confirmados por telefone");
    expect(GALLERY_NOTE).toContain("referência");
  });
});

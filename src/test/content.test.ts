import { describe, expect, it } from "vitest";

import { FAQ } from "@/content/faq";
import { GALLERY } from "@/content/gallery";
import { HOURS, HOURS_PLATE_ORDER, formatHours, todayHours } from "@/content/hours";
import { MENU_SECTIONS } from "@/content/menu";
import { SPECIES } from "@/content/species";
import { SITE, WHATSAPP_MESSAGES, whatsapp } from "@/content/site";

describe("Horários do pesqueiro", () => {
  it("tem os sete dias da semana e fecha apenas na quarta", () => {
    expect(HOURS).toHaveLength(7);

    const closed = HOURS.filter((entry) => entry.closed);
    expect(closed).toHaveLength(1);
    expect(closed[0]?.day).toBe("Quarta-feira");
  });

  it("devolve fechado quando o dia é quarta-feira", () => {
    const wednesday = new Date("2026-12-23T12:00:00");
    expect(wednesday.getDay()).toBe(3);

    const entry = todayHours(wednesday);
    expect(entry.day).toBe("Quarta-feira");
    expect(formatHours(entry)).toBe("Fechado");
  });

  it("mostra a faixa de horário nos dias abertos", () => {
    const monday = new Date("2026-12-21T12:00:00");
    expect(formatHours(todayHours(monday))).toBe("06:00–18:00");
  });

  it("lista os sete dias na ordem da placa", () => {
    expect(HOURS_PLATE_ORDER).toHaveLength(7);
    expect(HOURS_PLATE_ORDER[0]?.day).toBe("Segunda-feira");
    expect(HOURS_PLATE_ORDER.at(-1)?.day).toBe("Domingo");
  });
});

describe("Contato", () => {
  it("codifica acentos e símbolos na mensagem do WhatsApp", () => {
    const url = whatsapp("Olá, tudo bem? Preço & reserva");

    expect(url.startsWith(`https://wa.me/${SITE.whatsappNumber}?text=`)).toBe(true);
    expect(url).toContain("Ol%C3%A1");
    expect(url).toContain("%26");
    expect(url).not.toContain("&");
  });

  it("tem uma mensagem pronta para cada contexto", () => {
    expect(Object.keys(WHATSAPP_MESSAGES)).toEqual(
      expect.arrayContaining(["pesca", "cardapio", "eventos", "reserva", "geral"]),
    );
  });
});

describe("Ressalva de dado não confirmado", () => {
  it("traz a palavra referência na nota de preço", () => {
    expect(SITE.priceNote).toContain("referência");
    expect(SITE.hoursNote).toContain("sujeitos a altera");
  });

  it("fala em décadas em vez de um número exato de anos", () => {
    expect(SITE.traditionLine).toContain("décadas");
    expect(SITE.traditionLine).not.toMatch(/\b(22|25)\b/);
  });

  it("não publica o CNPJ em nenhum campo do site", () => {
    expect(JSON.stringify(SITE)).not.toContain("46.100.783");
  });

  it("não inventa preço de prato no cardápio", () => {
    const prices = MENU_SECTIONS.flatMap((section) =>
      section.items.map((item) => item.price),
    );
    expect(prices.every((price) => price === undefined)).toBe(true);
  });
});

describe("Conteúdo do lago e da home", () => {
  it("lista as seis espécies do briefing", () => {
    expect(SPECIES).toHaveLength(6);
    expect(SPECIES.map((species) => species.name)).toEqual([
      "Tambaqui",
      "Tilápia",
      "Catfish",
      "Pintado",
      "Pacu",
      "Dourado",
    ]);
  });

  it("tem cinco itens de galeria e oito perguntas no FAQ", () => {
    expect(GALLERY).toHaveLength(5);
    expect(FAQ).toHaveLength(8);
  });
});

import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { AmbientVideo } from "@/components/site/AmbientVideo";
import { HookDrop } from "@/components/site/HookDrop";

/**
 * Invariantes do project3: o anzol é decorativo e nunca some do layout,
 * e nenhuma cena anima com som sem o pedido explícito do visitante.
 */

describe("Anzol que puxa a próxima seção", () => {
  it("é puramente decorativo: a camada do anzol sai aria-hidden", () => {
    const markup = renderToStaticMarkup(
      <HookDrop>
        <p>conteúdo da seção</p>
      </HookDrop>,
    );

    expect(markup).toContain('aria-hidden="true"');
    expect(markup).toContain("conteúdo da seção");
  });

  it("envolve o conteúdo no bloco que recebe o puxão", () => {
    const markup = renderToStaticMarkup(
      <HookDrop>
        <p>conteúdo da seção</p>
      </HookDrop>,
    );

    expect(markup).toContain("hook-pull");
  });

  it("desenha a linha e o anzol em latão, sem cor crua", () => {
    const markup = renderToStaticMarkup(
      <HookDrop>
        <p>conteúdo da seção</p>
      </HookDrop>,
    );

    expect(markup).toContain("text-brass");
    expect(markup).not.toMatch(/#[0-9a-f]{3,6}/i);
    expect(markup).not.toContain("text-white");
    expect(markup).not.toContain("bg-black");
  });
});

describe("Cena animada com som", () => {
  it("sem vídeo, mostra a foto estática e nenhum botão de som", () => {
    const markup = renderToStaticMarkup(
      <AmbientVideo poster="/img/wood-stove.jpg" alt="Fogão a lenha" />,
    );

    expect(markup).toContain('src="/img/wood-stove.jpg"');
    expect(markup).not.toContain("<video");
    expect(markup).not.toContain("<button");
  });

  it("com vídeo, o clipe entra mudo, em loop e sem autoplay com som", () => {
    const markup = renderToStaticMarkup(
      <AmbientVideo
        src="/media/fogao-lenha.mp4"
        poster="/img/wood-stove.jpg"
        alt="Fogão a lenha"
      />,
    );

    expect(markup).toContain("<video");
    expect(markup).toContain("muted");
    expect(markup).toContain("loop");
    expect(markup).toMatch(/playsinline/i);
    expect(markup).toContain('poster="/img/wood-stove.jpg"');
  });

  it("o som só aparece quando existe áudio, e começa desligado", () => {
    const markup = renderToStaticMarkup(
      <AmbientVideo
        poster="/img/wood-stove.jpg"
        alt="Fogão a lenha"
        audio="/media/lenha-queimando.mp3"
      />,
    );

    expect(markup).toContain("<audio");
    expect(markup).toContain('loop');
    expect(markup).toContain('aria-pressed="false"');
    expect(markup).toContain("Ouvir a lenha");
  });

  it("mantém a legenda de ressalva quando ela é passada", () => {
    const markup = renderToStaticMarkup(
      <AmbientVideo
        poster="/img/wood-stove.jpg"
        alt="Fogão a lenha"
        caption="Imagem ilustrativa. Consulte a apresentação e a disponibilidade do dia."
      />,
    );

    expect(markup).toContain("Imagem ilustrativa");
    expect(markup).toContain("<figcaption");
  });
});

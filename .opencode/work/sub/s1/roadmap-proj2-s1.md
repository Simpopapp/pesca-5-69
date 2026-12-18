# roadmap-proj2-s1 — Abertura, tese e lago

## Fase 1 — Opening
- [ ] `.opencode/work/sub/s1/out/src/sections/home/Opening.tsx` com h1 em `MaskedLines`,
  imagem eager, kenburns e `ParallaxLayer`
- Gates: h1 = 1 · imagem com `eager` · sem cor crua

## Fase 2 — Thesis
- [ ] `Thesis.tsx` com `Counter` nos numerais, `RippleLines` e `IMG.morningMist`
- Gates: sem número exato de anos · "4,5" com "avaliações no Google" · sem cor crua

## Fase 3 — TheLake
- [ ] `TheLake.tsx` com as 6 espécies mapeadas de `SPECIES`, registro em mono e `Marquee`
- Gates: `SPECIES.length` = 6 renderizadas do array · `SPECIES_NOTE` visível · sticky intacto

## Gates finais do pacote
- [ ] `oj typecheck -b --noEmit` limpo
- [ ] `bunx vitest run` verde
- [ ] Nenhum arquivo fora da pasta de espera do s1 foi tocado

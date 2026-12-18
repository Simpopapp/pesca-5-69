# roadmap-proj1-s1 — Abertura, tese e lago

## Fase 1 — Opening
- [ ] `src/sections/home/Opening.tsx` com h1 único, imagem eager, kenburns e parallax
- Gates: `rg "text-white|bg-black|bg-\[#" src/sections/home/Opening.tsx` vazio · h1 = 1

## Fase 2 — Thesis
- [ ] `src/sections/home/Thesis.tsx` com tese, 3 numerais e ContourLines
- Gates: sem número exato de anos · ContourLines presente

## Fase 3 — TheLake
- [ ] `src/sections/home/TheLake.tsx` com as 6 espécies mapeadas de SPECIES e Marquee
- Gates: `SPECIES.length` = 6 renderizadas · SPECIES_NOTE visível

## Gates finais do pacote
- [ ] `oj typecheck -b --noEmit` limpo
- [ ] `bunx vitest run` verde
- [ ] Nenhum arquivo fora dos 3 do escopo foi tocado

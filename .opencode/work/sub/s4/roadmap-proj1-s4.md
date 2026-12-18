# roadmap-proj1-s4 — Rotas Pesca e Cardápio

## Fase 1 — /pesca
- [ ] `src/routes/pesca.tsx` completa: como funciona, espécies, valores, o que levar, mini-FAQ, CTA
- Gates: h1 = 1 · 6 espécies renderizadas · "referência" presente na tela de preços

## Fase 2 — /cardapio
- [ ] `src/routes/cardapio.tsx` completa: MenuList, bloco do balcão, ressalva, CTA
- Gates: h1 = 1 · `MenuList` importado · `MENU_NOTE` visível

## Gates finais do pacote
- [ ] `head()` mantido e único nas duas rotas
- [ ] `oj typecheck -b --noEmit` limpo
- [ ] `bunx vitest run` verde
- [ ] `rg "text-white|bg-black|bg-\[#" src/routes/pesca.tsx src/routes/cardapio.tsx` vazio

# roadmap-proj1-s5 — Rotas Eventos e Galeria

## Fase 1 — /eventos
- [ ] `src/routes/eventos.tsx` completa: tipos de evento, o que preparamos, como reservar, HoursPlate, CTA
- Gates: h1 = 1 · 4 tipos de evento · nenhum número de capacidade inventado

## Fase 2 — /galeria
- [ ] `src/routes/galeria.tsx` completa: grade com GALLERY, bloco fora da galeria, nota, CTA
- Gates: h1 = 1 · 5 itens de GALLERY renderizados · GALLERY_NOTE visível

## Gates finais do pacote
- [ ] `head()` mantido e único nas duas rotas
- [ ] `oj typecheck -b --noEmit` limpo
- [ ] `bunx vitest run` verde
- [ ] `rg "text-white|bg-black|bg-\[#" src/routes/eventos.tsx src/routes/galeria.tsx` vazio

# roadmap-proj1-s2 — Serviços, cardápio e um dia

## Fase 1 — Services
- [ ] `src/sections/home/Services.tsx` com os 3 serviços mapeados e links reais
- Gates: `SERVICES.length` = 3 renderizados · 0 `href="#"` no arquivo

## Fase 2 — MenuHighlight
- [ ] `src/sections/home/MenuHighlight.tsx` com ImageFrame + MenuList
- Gates: `MenuList` importado · nenhum preço literal no arquivo

## Fase 3 — DayInLife
- [ ] `src/sections/home/DayInLife.tsx` com 5 marcos de 06:00 a 18:00 e CTA
- Gates: 5 marcos · WhatsAppButton presente

## Gates finais do pacote
- [ ] `oj typecheck -b --noEmit` limpo
- [ ] `bunx vitest run` verde
- [ ] `rg "text-white|bg-black|bg-\[#" src/sections/home/Services.tsx src/sections/home/MenuHighlight.tsx src/sections/home/DayInLife.tsx` vazio

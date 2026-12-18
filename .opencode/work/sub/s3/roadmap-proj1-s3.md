# roadmap-proj1-s3 — Galeria, vozes, visita e FAQ

## Fase 1 — GalleryStrip
- [ ] `src/sections/home/GalleryStrip.tsx` com os 5 itens de GALLERY e span do array
- Gates: 5 itens renderizados · só o primeiro com `eager`

## Fase 2 — Voices
- [ ] `src/sections/home/Voices.tsx` com REPUTATION e os 3 REVIEWS
- Gates: nota de origem visível · nenhuma pessoa inventada

## Fase 3 — Visit
- [ ] `src/sections/home/Visit.tsx` com id="visite", HoursPlate, MapPanel e CTA
- Gates: `id="visite"` presente · CTA presente

## Fase 4 — Faq
- [ ] `src/sections/home/Faq.tsx` com Accordion do shadcn e os itens de FAQ
- Gates: `FAQ.length` itens · Accordion importado de `@/components/ui/accordion`

## Gates finais do pacote
- [ ] `oj typecheck -b --noEmit` limpo
- [ ] `bunx vitest run` verde
- [ ] `rg "text-white|bg-black|bg-\[#" src/sections/home/` vazio para os 4 arquivos do pacote

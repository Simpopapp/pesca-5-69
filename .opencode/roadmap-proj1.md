# Roadmap — Pesqueiro São Francisco (project1)

> Execução em ondas. `[x]` só com a linha de Gates verde e números reais.
> O "como" está em `prd-project1.md`; o "quê/por quê" em `project1.md`.

## F0 — Fundação e contratos (agente principal)
- [x] Tokens de cor, tipografia e textura em `src/styles.css`
- [x] Fontes Fraunces + Archivo e metadados pt-BR em `src/routes/__root.tsx`
- [x] `src/content/*` (site, hours, species, menu, services, reviews, faq, images, gallery)
- [x] `src/components/site/*` base + `src/hooks/use-reveal.ts` + `use-scroll-progress.ts`
- [x] `SiteHeader` + `SiteFooter` com contato em toda rota
- Gates: typecheck limpo (build OK) · vitest 13/13 · 0 cor crua em `src/components/site`

## F1 — Home A: abertura, tese, lago (subagente s1)
- [x] `Opening.tsx` · `Thesis.tsx` · `TheLake.tsx`
- Gates: h1 = 1 na home · parallax via `useScrollProgress` com reduced-motion · 6 espécies no marquee

## F2 — Home B: serviços, cardápio, um dia (subagente s2)
- [x] `Services.tsx` · `MenuHighlight.tsx` · `DayInLife.tsx`
- Gates: 3 serviços mapeados com link real · ressalva de preço na tela · timeline 06:00–18:00

## F3 — Home C: galeria, vozes, visita, FAQ (subagente s3)
- [x] `GalleryStrip.tsx` · `Voices.tsx` · `Visit.tsx` · `Faq.tsx`
- Gates: accordion do shadcn com 8 itens · mapa embutido · lazy em toda imagem abaixo da dobra

## F4 — Rotas internas (subagentes s4 e s5)
- [x] `pesca.tsx` + `cardapio.tsx` (s4)
- [x] `eventos.tsx` + `galeria.tsx` (s5)
- Gates: `head()` único por rota · h1 = 1 em todas · CTA de contato em todas

## F5 — Montagem da home e imagens
- [x] `src/routes/index.tsx` monta os 10 blocos sem placeholder
- [x] 12 imagens geradas em `public/img/` e plugadas via `src/content/images.ts`
- Gates: 0 `data-lovable-blank-page-placeholder` · 0 imagem com `opacity: 0` · alt em 100%

## F6 — QA global e fechamento
- [x] Responsivo 375 / 768 / 1440 sem scroll horizontal em 6 rotas
- [x] `src/test/content.test.ts` com 12 testes de horários, WhatsApp e ressalva de preço
- [x] Correções de integração: `ImageFrame` complete-check, token `--on-deep`, overlay do hero
- Gates: vitest 13/13 · build OK · 0 cor crua em código do site · 0 console errors

---

**Próximo remix:** roadmap central concluído. Pendências que dependem do dono do
pesqueiro: confirmar preços, horários de feriado, cardápio oficial, espécies
disponíveis e o número de WhatsApp; e substituir as imagens de referência pelas fotos
oficiais do lugar.

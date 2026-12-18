# Roadmap — project2 · Reformulação de UX/UI, tipografia e identidade visual

> Execução em ondas. `[x]` só com a linha de Gates verde e números reais.
> O "como" está em `prd-project2.md`; o "quê/por quê" em `project2.md`.
> Estrutura narrativa congelada: ordem dos 10 blocos e das 6 rotas não muda.

## F0 — Fundação e contratos (agente principal)
- [x] Tokens novos em `src/styles.css`: `--font-mono`, `--paper-deep`, `--brass-deep`, `--water-deep`, escala de texto
- [x] `Space Mono` no `FONT_HREF` de `src/routes/__root.tsx`
- [x] Utilitários `.type-eyebrow`, `.type-data`, `.type-figure`, `.type-lead`, `.display-wonk`, `.masked-line`, `.ripple`, `.scroll-progress`, `.page-fade`
- [x] Componentes: `MaskedLines`, `Counter`, `MagneticButton`, `ScrollProgress`, `RippleLines`, `ParallaxLayer`, `PageFade`
- [x] Ícones: `HookIcon`, `FloatIcon`, `LeadIcon`, `ReelIcon`, `CompassIcon`, `CastIcon`
- [x] `SectionLabel`, `Section`, `ImageFrame` atualizados sem quebrar chamadas existentes
- Gates: typecheck limpo · vitest 14/14 · 0 cor crua em `src/components` e `src/styles.css` · `package.json` inalterado

## F1 — Home A: abertura, tese, lago (subagente s1)
- [x] `Opening.tsx` · `Thesis.tsx` · `TheLake.tsx` reformulados
- Gates: h1 = 1 na home · 6 espécies do array · `SPECIES_NOTE` visível · "4,5" com "avaliações no Google" · sem número exato de anos

## F2 — Home B: serviços, cardápio, um dia (subagente s2)
- [x] `Services.tsx` · `MenuHighlight.tsx` · `DayInLife.tsx` reformulados
- Gates: 3 serviços de `SERVICES` com link real · ressalva de preço na tela · timeline 06:00–18:00 com 5 momentos

## F3 — Home C: galeria, vozes, visita, FAQ (subagente s3)
- [x] `GalleryStrip.tsx` · `Voices.tsx` · `Visit.tsx` · `Faq.tsx` reformulados
- Gates: accordion com 8 itens · mapa embutido · nota de galeria e nota de reputação visíveis

## F4 — Rotas internas (subagentes s4 e s5)
- [x] `pesca.tsx` + `cardapio.tsx` (s4)
- [x] `eventos.tsx` + `galeria.tsx` + `contato.tsx` (s5)
- Gates: `head()` único por rota · h1 = 1 em todas as 6 · CTA de contato em todas · nenhuma ressalva removida

## F5 — Casca: header e footer (subagente s6)
- [x] `SiteHeader.tsx` com `ScrollProgress`, nav animada e CTA
- [x] `SiteFooter.tsx` com batimetria e rótulos em mono
- Gates: contato em toda rota · 6 rotas na navegação · `aria-expanded` no botão mobile

## F6 — Imagens ilustrativas (agente principal)
- [x] 8 imagens geradas em `public/img/` e plugadas via `src/content/images.ts`
- Gates: 8 arquivos novos · 8 chaves novas em `IMG` · alt em 100% · 0 imagem com `opacity: 0`

## F7 — QA global e fechamento (agente principal)
- [x] Responsivo 375 / 768 / 1280 / 1440 nas 6 rotas sem scroll horizontal
- [x] `prefers-reduced-motion`: nenhum elemento nasce invisível
- [x] Console limpo nas 6 rotas
- [x] Teste novo cobrindo as invariantes do project2
- Gates: vitest 27/27 · typecheck limpo · 0 cor crua em `src/` · 0 console error · 0 scroll horizontal nas 4 larguras

### Correcções encontradas no F7
- `tailwind-merge` classificava `text-h1`/`text-h2` como cor de texto e os descartava
  quando apareciam junto de `text-foreground` ou `text-on-deep`. Dois títulos da home
  (serviços e galeria) renderizavam a 16px. Corrigido em `src/lib/utils.ts` com
  `extendTailwindMerge` registrando a escala própria no grupo `font-size`, com teste
  próprio em `src/test/project2.test.tsx`.
- `RippleLines` fora de `Thesis` causava 144px de scroll horizontal em 375px; a camada
  passou a ser recortada.
- Rótulos e notas sobre as bandas escuras usavam `text-muted-foreground` e ficavam
  ilegíveis; `SectionLabel` ganhou a variante `onDeep` e as três bandas foram corrigidas.

---

**Próximo remix:** pendências que dependem do dono do pesqueiro — confirmar preços,
horários de feriado, cardápio oficial, espécies disponíveis e o número de WhatsApp; e
substituir as imagens de referência pelas fotos oficiais do lugar.

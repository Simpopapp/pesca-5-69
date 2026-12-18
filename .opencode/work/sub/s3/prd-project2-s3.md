# prd-project2-s3 — Galeria, vozes, visita e FAQ

## 1. Decisões técnicas que você segue
- Stack fixo: TanStack Start + React 19 + Tailwind v4. **Nenhum pacote novo.**
- Cores só por token: `bg-paper`, `bg-sand`, `bg-moss`, `bg-moss-deep`, `bg-clay`,
  `bg-brass`, `bg-water`, `bg-water-deep`, `bg-paper-deep`, `bg-brass-deep`,
  `border-line`, `text-foreground`, `text-on-deep`, `text-muted-foreground`,
  `text-clay`, `text-brass`, `text-moss`, `text-line`, `font-display`, `font-sans`,
  `font-mono`.
- **Proibido** `text-white`, `bg-black`, `bg-[#...]` ou qualquer cor crua.
- Imagens só via `ImageFrame` e só com caminho de `src/content/images.ts` (`IMG`) ou
  do array `GALLERY`.
- Você **não** escreve em `src/`. Escreva em
  `.opencode/work/sub/s3/out/src/sections/home/<arquivo>.tsx`.

## 2. Contratos que você consome
```ts
Container({ className?, children })
Section({ id?, className?, children, tone?: "paper"|"sand"|"deep"|"water", rings? })
SectionLabel({ children, accent?, className?, index? })
Reveal({ children, delay?, className? })
MaskedLines({ lines, as?, className?, delay?, stagger? })
Counter({ to, decimals?, prefix?, suffix?, className?, duration? })
MagneticButton({ children, className?, strength? })
RippleLines({ className?, rings? })
ContourLines({ className?, rings? })
ImageFrame({ src, alt, className?, eager?, ratio?, caption? })
HoursPlate({ className? })
MapPanel({ className? })
WhatsAppButton({ message, children, variant?, className? })
FishIcon({ className? })
// @/components/site/icons/
HookIcon FloatIcon LeadIcon ReelIcon CompassIcon CastIcon   // todos ({ className? })
// @/components/ui/accordion
Accordion AccordionContent AccordionItem AccordionTrigger
// @/content/
IMG, SITE, WHATSAPP_MESSAGES, GALLERY, GALLERY_NOTE, REVIEWS, REPUTATION, FAQ
```

Classes CSS prontas: `.type-eyebrow`, `.type-data`, `.type-figure`, `.type-lead`,
`.display-wonk`, `.register-col`.

## 3. Escopo por fase e aceite

### Fase 1 — `GalleryStrip.tsx`
Banda de água (`tone="water"`).
- Título em `MaskedLines`, `RippleLines` como camada decorativa.
- Os 5 itens vêm do array `GALLERY` (map, nunca copiados à mão), com `ImageFrame` e
  legenda em `font-mono`.
- `GALLERY_NOTE` visível.
**Aceite:** 5 itens do array · `GALLERY_NOTE` visível · sem cor crua.

### Fase 2 — `Voices.tsx`
Banda escura (`tone="deep"`).
- O 4,5 vira `Counter to={4.5} decimals={1}` em `.type-figure`, com "/ 5" ao lado.
- `IMG.childBank` entra como imagem de apoio.
- As 3 sínteses de `REVIEWS` continuam com a fonte "Tema recorrente nas avaliações".
- `REPUTATION.note` visível.
**Aceite:** 3 avaliações do array · nota de reputação visível · sem cor crua.

### Fase 3 — `Visit.tsx`
Banda areia (`tone="sand"`).
- `HoursPlate` e `MapPanel` mantidos.
- `IMG.sunsetWater` como apoio visual.
- `WhatsAppButton` com `WHATSAPP_MESSAGES.reserva` e o telefone mantidos.
**Aceite:** mapa embutido · placa de horários · CTA de contato · sem cor crua.

### Fase 4 — `Faq.tsx`
Banda papel (`tone="paper"`).
- Accordion do shadcn com os 8 itens de `FAQ`, gatilho com número de registro em
  `font-mono`.
- Telefone e `WhatsAppButton` com `WHATSAPP_MESSAGES.geral` mantidos.
**Aceite:** accordion com 8 itens · CTA de contato · sem cor crua.

## 4. Casos de borda
- `MaskedLines`, `Reveal`, `Counter` e `RippleLines` já tratam reduced-motion.
- Sobre fundo escuro use `text-on-deep`; nunca `text-white`.
- Em 375px a grade da galeria vira coluna única.

## 5. Tools e skills
- `code--write` para os quatro arquivos na pasta de espera.
- `rg` para conferir que nenhuma cor crua entrou.
- `bunx vitest run` e `oj typecheck -b --noEmit` como gate final.

## 6. Registro de decisões
(começa vazio — preencha numerado)

## 7. Proibições
- Não editar `src/**`, `src/content/*`, `src/components/*`, `src/styles.css`,
  `src/hooks/*`, `src/routes/*`.
- Não criar rota nova.
- Não instalar dependência.
- Não perguntar ao usuário. Não usar `oc`/monitor. Não marcar o roadmap central.

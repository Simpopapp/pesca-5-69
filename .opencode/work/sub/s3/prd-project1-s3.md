# prd-project1-s3 — Galeria, vozes, visita e FAQ

## 1. Decisões técnicas que você segue
- Nenhum pacote novo. Cores só por token (`bg-paper`, `bg-sand`, `bg-moss`,
  `bg-moss-deep`, `text-clay`, `bg-clay`, `text-brass`, `border-line`,
  `text-muted-foreground`, `text-foreground`, `font-display`, `font-sans`).
- **Proibido** `text-white`, `bg-black`, `bg-[#...]`.
- Imagens só via `ImageFrame` (lazy por padrão; `eager` só na primeira da galeria).
- FAQ usa o `Accordion` de `@/components/ui/accordion` — ele já traz a semântica
  acessível. Não implemente accordion na mão.

## 2. Contratos que você consome
```ts
Container({ className?, children })
Section({ id?, className?, children })
SectionLabel({ children, accent?, className? })
Reveal({ children, delay?, className? })
ImageFrame({ src, alt, className?, eager?, ratio? })
HoursPlate({ className? })          // já lê o dia de hoje após hidratação
MapPanel({ className? })            // mapa + endereço + "Abrir rota"
WhatsAppButton({ message, children, variant?, className? })
FishIcon({ className? })

// src/content/gallery.ts
GALLERY: { src, alt, caption, span }[], GALLERY_NOTE
// src/content/reviews.ts
REVIEWS: { quote, source }[], REPUTATION: { googleScore, googleCount, facebookScore, facebookCount, note }
// src/content/faq.ts
FAQ: { q, a }[]
// src/content/site.ts
SITE, WHATSAPP_MESSAGES
```

## 3. Escopo por fase e aceite

### Fase 1 — `GalleryStrip.tsx`
Grade de 12 colunas usando o `span` de cada item de `GALLERY`, com alturas diferentes e
`ImageFrame` em cada item. Legenda em `font-sans` pequeno abaixo. Nota `GALLERY_NOTE`
no rodapé da seção.
**Aceite:** os 5 itens mapeados de `GALLERY`; `span` do array aplicado; só o primeiro com
`eager`.

### Fase 2 — `Voices.tsx`
Sobre `bg-moss-deep` com texto claro por token (`text-paper`): à esquerda o numeral
`REPUTATION.googleScore` em `font-display` grande com `googleCount`; à direita os 3
`REVIEWS` em `Reveal` com stagger. Fechar com a `REPUTATION.note`.
**Aceite:** nada é atribuído a uma pessoa; a nota de origem aparece.

### Fase 3 — `Visit.tsx`
Bloco "Visite" com `id="visite"`: `HoursPlate` à esquerda, `MapPanel` à direita, e acima
um `SectionLabel` "Visite". Abaixo, `WhatsAppButton` com `WHATSAPP_MESSAGES.reserva`.
**Aceite:** `id="visite"` presente; HoursPlate e MapPanel usados; CTA presente.

### Fase 4 — `Faq.tsx`
Accordion com os itens de `FAQ`, um `AccordionItem` por par, gatilho em `font-display` e
resposta em `font-sans`. Abaixo, linha com telefone (`SITE.phoneHref`) e
`WhatsAppButton` variante `outline`.
**Aceite:** `FAQ.length` itens; `Accordion` do shadcn importado; nenhum `dangerouslySetInnerHTML`.

## 4. Casos de borda
- `HoursPlate` e `MapPanel` já tratam SSR/hidratação; não repita a lógica.
- `text-paper` sobre `bg-moss-deep` precisa manter contraste — não escureça o fundo.
- Acordeão aberto não pode empurrar o layout de forma abrupta em 375px.

## 5. Tools e skills
- `code--write` nos quatro arquivos; `rg` para cor crua.
- `oj typecheck -b --noEmit` e `bunx vitest run` como gate.

## 6. Registro de decisões
(começa vazio — preencha numerado)

## 7. Proibições
- Não editar `src/content/*`, `src/components/site/*`, `src/components/ui/*`,
  `src/styles.css`, `src/hooks/*`.
- Não criar nem editar rotas.
- Não instalar dependência. Não perguntar ao usuário. Não usar `oc`. Não marcar o
  roadmap central.

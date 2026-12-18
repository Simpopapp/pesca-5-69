# prd-project1-s5 — Rotas Eventos e Galeria

## 1. Decisões técnicas que você segue
- TanStack Start file-based: não mude `createFileRoute("/eventos")` nem
  `createFileRoute("/galeria")`.
- Mantenha o `head()` existente; pode ampliar, nunca remover.
- Cores só por token. **Proibido** `text-white`, `bg-black`, `bg-[#...]`.
- Nenhum pacote novo. Imagens só via `ImageFrame` com `IMG`.

## 2. Contratos que você consome
```ts
Container({ className?, children })
Section({ id?, className?, children })
SectionLabel({ children, accent?, className? })
Reveal({ children, delay?, className? })
ImageFrame({ src, alt, className?, eager?, ratio? })
HoursPlate({ className? })
MapPanel({ className? })
PageHero({ eyebrow, title, lead, image, alt })
WhatsAppButton({ message, children, variant?, className? })
FishIcon({ className? })
ContourLines({ className?, rings? })

// src/content
GALLERY, GALLERY_NOTE
SERVICES
SITE, WHATSAPP_MESSAGES
IMG
```

## 3. Escopo por fase e aceite

### Fase 1 — `src/routes/eventos.tsx`
Estrutura: `PageHero` (manter) → "Para que serve" com 4 tipos de evento (aniversário,
confraternização de empresa, almoço de família, dia de pesca em grupo) em layout
assimétrico → "O que a gente prepara" (mesas, área coberta, comida, espaço para o grupo)
→ "Como reservar" em 3 passos → faixa com `HoursPlate` → `WhatsAppButton` com
`WHATSAPP_MESSAGES.eventos`.
**Aceite:** um `<h1>`; 4 tipos de evento; nenhum preço ou capacidade numérica inventada;
CTA com a mensagem de eventos.

### Fase 2 — `src/routes/galeria.tsx`
Estrutura: `PageHero` (manter) → grade de 12 colunas com os 5 itens de `GALLERY`
usando o `span` do array, alturas variadas e legenda → bloco "Fora da galeria" com
`ImageFrame` de `IMG.liveMusic` e `IMG.grill` lado a lado → `GALLERY_NOTE` →
`WhatsAppButton` com `WHATSAPP_MESSAGES.geral`.
**Aceite:** um `<h1>`; os 5 itens de `GALLERY` renderizados; `GALLERY_NOTE` visível;
lazy em tudo menos no primeiro.

## 4. Casos de borda
- `GALLERY` pode crescer: mapeie o array.
- Em 375px a grade vira coluna única; a legenda não pode cortar.
- Não invente "capacidade para 200 pessoas": escreva "fale com a gente para saber o
  espaço disponível para o seu grupo".

## 5. Tools e skills
- `code--edit` / `code--write` nas duas rotas.
- `rg -n "GALLERY" src/routes/galeria.tsx` como prova do aceite.
- `oj typecheck -b --noEmit` e `bunx vitest run` como gate.

## 6. Registro de decisões
(começa vazio — preencha numerado)

## 7. Proibições
- Não editar `src/content/*`, `src/components/site/*`, `src/styles.css`, `src/hooks/*`.
- Não editar outras rotas.
- Não instalar dependência. Não perguntar ao usuário. Não usar `oc`. Não marcar o
  roadmap central.

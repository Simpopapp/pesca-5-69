# prd-project1-s2 — Serviços, cardápio em destaque e um dia

## 1. Decisões técnicas que você segue
- Nenhum pacote novo. Cores só por token (`bg-paper`, `bg-sand`, `bg-moss`,
  `bg-moss-deep`, `text-clay`, `bg-clay`, `text-brass`, `border-line`,
  `text-muted-foreground`, `text-foreground`, `font-display`, `font-sans`).
- **Proibido** `text-white`, `bg-black`, `bg-[#...]`.
- Imagens só via `ImageFrame` com caminho de `IMG`.
- Links internos só com `Link` de `@tanstack/react-router`.

## 2. Contratos que você consome
```ts
Container({ className?, children })
Section({ id?, className?, children })
SectionLabel({ children, accent?, className? })
Reveal({ children, delay?, className? })
ImageFrame({ src, alt, className?, eager?, ratio? })
MenuList({ sections, className? })                 // já renderiza MENU_NOTE no fim
WhatsAppButton({ message, children, variant?, className? })  // "solid" | "outline" | "clay"
FishIcon({ className? })

// src/content/services.ts
SERVICES: { slug, index, title, blurb, image, alt, to, cta }[]
// src/content/menu.ts
MENU_SECTIONS, MENU_NOTE
// src/content/site.ts
SITE, WHATSAPP_MESSAGES
// src/content/images.ts
IMG
```

## 3. Escopo por fase e aceite

### Fase 1 — `Services.tsx`
Três serviços de `SERVICES`, em layout assimétrico (nunca três colunas iguais): o
primeiro ocupa 7 colunas com imagem grande, os outros dois dividem 5 colunas empilhados.
Cada um com `index` ("01", "02", "03") em `font-sans` uppercase, título em
`font-display`, `blurb`, `ImageFrame` e `Link` para `to` com o texto `cta`.
**Aceite:** os 3 itens de `SERVICES` mapeados do array; cada `Link` usa o `to` do item;
nenhum `href="#"`.

### Fase 2 — `MenuHighlight.tsx`
Destaque de cardápio sobre `bg-sand`: à esquerda um `ImageFrame` vertical com
`IMG.tilapiaDish`; à direita `MenuList` com as três seções de `MENU_SECTIONS`.
**Aceite:** `MenuList` usado (a ressalva `MENU_NOTE` sai junto); nenhum preço digitado à
mão no arquivo.

### Fase 3 — `DayInLife.tsx`
Linha do tempo "Um dia no pesqueiro", das 06:00 às 18:00, com 5 marcos:
06:00 abertura da margem · 09:00 primeira pescaria · 12:00 almoço no restaurante ·
15:00 café e conversa · 18:00 fechamento. Cada marco em `Reveal` com stagger.
Fecha com `WhatsAppButton` usando `WHATSAPP_MESSAGES.reserva`.
**Aceite:** 5 marcos; horário de fechamento igual a 18:00; CTA presente.

## 4. Casos de borda
- `SERVICES` pode crescer: mapeie o array, não copie os três itens.
- Em 375px a assimetria vira coluna única — teste mentalmente `md:` em tudo.
- `MenuList` já imprime a nota de ressalva; não repita o texto.

## 5. Tools e skills
- `code--write` nos três arquivos; `rg` para varrer cor crua e `href="#"`.
- `oj typecheck -b --noEmit` e `bunx vitest run` como gate.

## 6. Registro de decisões
(começa vazio — preencha numerado)

## 7. Proibições
- Não editar `src/content/*`, `src/components/site/*`, `src/styles.css`, `src/hooks/*`.
- Não criar nem editar rotas.
- Não instalar dependência. Não perguntar ao usuário. Não usar `oc`. Não marcar o
  roadmap central.

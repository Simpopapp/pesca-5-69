# prd-project1-s4 — Rotas Pesca e Cardápio

## 1. Decisões técnicas que você segue
- TanStack Start file-based: o arquivo **é** a rota. Não mude o caminho de
  `createFileRoute("/pesca")` nem `createFileRoute("/cardapio")`.
- Mantenha o `head()` já existente nos stubs (título e descrição únicos). Pode ampliar
  meta, nunca remover.
- Cores só por token. **Proibido** `text-white`, `bg-black`, `bg-[#...]`.
- Nenhum pacote novo. Imagens só via `ImageFrame` com `IMG`.

## 2. Contratos que você consome
```ts
Container({ className?, children })
Section({ id?, className?, children })
SectionLabel({ children, accent?, className? })
Reveal({ children, delay?, className? })
ImageFrame({ src, alt, className?, eager?, ratio? })
MenuList({ sections, className? })
HoursPlate({ className? })
MapPanel({ className? })
PageHero({ eyebrow, title, lead, image, alt })
WhatsAppButton({ message, children, variant?, className? })
FishIcon({ className? })
ContourLines({ className?, rings? })

// src/content
SPECIES, SPECIES_NOTE
MENU_SECTIONS, MENU_NOTE
SITE, WHATSAPP_MESSAGES, whatsapp
IMG
FAQ                                  // para uma mini-FAQ ao pé da página
```

## 3. Escopo por fase e aceite

### Fase 1 — `src/routes/pesca.tsx`
Estrutura: `PageHero` (manter) → "Como funciona" em 3 passos numerados (chegar, escolher
o período, pescar e retirar) → grades de espécies com `SPECIES` mapeado e `FishIcon` →
"Valores de referência" com diária ~R$ 100 e meia-diária ~R$ 80, cada um acompanhado da
ressalva `SITE.priceNote` na mesma tela → "O que levar" (chapéu, repelente, cadeira,
isca) → mini-FAQ com 4 itens de `FAQ` → `WhatsAppButton` com `WHATSAPP_MESSAGES.pesca`.
**Aceite:** um `<h1>`; os 6 itens de `SPECIES` renderizados; a palavra "referência"
presente na tela de preços; nenhum dado sem ressalva.

### Fase 2 — `src/routes/cardapio.tsx`
Estrutura: `PageHero` (manter) → `MenuList` com `MENU_SECTIONS` → bloco "No balcão do
pesqueiro" com `ImageFrame` de `IMG.grill` e texto sobre comida caseira → "Para beber"
já vem do `MenuList` → faixa de ressalva `MENU_NOTE` → `WhatsAppButton` com
`WHATSAPP_MESSAGES.cardapio`.
**Aceite:** um `<h1>`; `MenuList` usado; `MENU_NOTE` visível; nenhum preço inventado.

## 4. Casos de borda
- Não duplique o `PageHero`: use o componente, não markup solto.
- Em 375px, a grade de espécies vira coluna única.
- Se precisar de um dado que não está em `src/content/*`, escreva a frase no arquivo com
  a ressalva explícita — não invente número.

## 5. Tools e skills
- `code--edit` / `code--write` nas duas rotas.
- `rg -n "referência|priceNote" src/routes/pesca.tsx` como prova do aceite de preço.
- `oj typecheck -b --noEmit` e `bunx vitest run` como gate.

## 6. Registro de decisões
(começa vazio — preencha numerado)

## 7. Proibições
- Não editar `src/content/*`, `src/components/site/*`, `src/styles.css`, `src/hooks/*`.
- Não editar outras rotas.
- Não instalar dependência. Não perguntar ao usuário. Não usar `oc`. Não marcar o
  roadmap central.

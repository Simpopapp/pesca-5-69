# prd-project1-s1 — Abertura, tese e lago

## 1. Decisões técnicas que você segue
- Stack fixo: TanStack Start + React 19 + Tailwind v4. **Nenhum pacote novo.**
- Cores só por token: `bg-paper`, `bg-sand`, `bg-moss`, `bg-moss-deep`, `text-clay`,
  `bg-clay`, `text-brass`, `bg-water`, `border-line`, `text-muted-foreground`,
  `text-foreground`, `font-display`, `font-sans`.
- **Proibido** `text-white`, `bg-black`, `bg-[#...]` ou qualquer cor crua.
- Movimento: use `Reveal`, `ContourLines`, `Marquee` e a classe `kenburns`. Nada de
  biblioteca de animação.
- Imagens só via `ImageFrame` e só com caminho de `src/content/images.ts` (`IMG`).

## 2. Contratos que você consome
```ts
// src/components/site/Container.tsx
Container({ className?, children })
// src/components/site/Section.tsx
Section({ id?, className?, children })            // já traz o padding vertical da seção
// src/components/site/SectionLabel.tsx
SectionLabel({ children, accent?, className? })
// src/components/site/Reveal.tsx
Reveal({ children, delay?, className? })          // delay em ms, stagger de 80ms
// src/components/site/ContourLines.tsx
ContourLines({ className?, rings? })              // svg currentColor, desenha no scroll
// src/components/site/Marquee.tsx
Marquee({ items: ReactNode[], className? })
// src/components/site/FishIcon.tsx
FishIcon({ className? })
// src/components/site/ImageFrame.tsx
ImageFrame({ src, alt, className?, eager?, ratio? })   // ratio tipo "16 / 9"
// src/hooks/use-scroll-progress.ts
useScrollProgress(distance?) => number            // 0..1, 0 com reduced-motion
// src/content/images.ts
IMG.heroLake
// src/content/site.ts
SITE, WHATSAPP_MESSAGES
// src/content/species.ts
SPECIES: { name, note }[], SPECIES_NOTE
```

## 3. Escopo por fase e aceite

### Fase 1 — `Opening.tsx`
Abertura em tela cheia: imagem `IMG.heroLake` com `eager`, classe `kenburns`, e
parallax vertical guidado por `useScrollProgress(700)` aplicado a `transform:
translate3d(0, Ypx, 0)` numa camada própria (nunca na imagem direta, para não brigar
com o ken burns).
- `<h1>` em `font-display`, peso leve, `clamp(3rem, 9vw, 8.5rem)`, linha ~0.92.
- Cópia: "O dia começa às seis." / lead: `SITE.intro`.
- Rótulo `SectionLabel accent` com "Pesqueiro São Francisco · Campinas".
- Dois CTAs: `WhatsAppButton` com `WHATSAPP_MESSAGES.reserva` e um link para `/pesca`.
- Indicador de scroll discreto na base.
**Aceite:** exatamente um `<h1>` no arquivo; imagem com `eager`; parallax retorna a
`progress` do hook; sem cor crua.

### Fase 2 — `Thesis.tsx`
Bloco editorial de tese sobre `bg-sand`: parágrafo grande em `font-display`, três
numerais destacados (mais de duas décadas / 6 espécies / 4,5 no Google) e `ContourLines`
como fundo em `text-line`.
**Aceite:** nenhum número exato de anos; menção a "4,5" acompanhada de "avaliações no
Google"; `ContourLines` presente.

### Fase 3 — `TheLake.tsx`
Seção do lago em duas colunas fixas (sticky) no desktop: à esquerda o texto e a nota
`SPECIES_NOTE`; à direita a lista das 6 espécies com `FishIcon`, nome em `font-display`
e nota em `font-sans`, cada uma em `Reveal` com stagger de 80ms. Abaixo, `Marquee` com
os nomes das espécies separados por `FishIcon`.
**Aceite:** as 6 espécies de `SPECIES` renderizadas a partir do array (não copiadas à
mão); `Marquee` presente; `SPECIES_NOTE` visível.

## 4. Casos de borda
- `useScrollProgress` devolve 0 com `prefers-reduced-motion` → o parallax some sozinho;
  não adicione transição própria que continue animando.
- `Reveal` já trata reduced-motion; não reimplemente.
- Texto longo não pode estourar em 375px: use `clamp()` e `max-w-*`.

## 5. Tools e skills
- `code--edit` / `code--write` para os três arquivos.
- `rg` para conferir que nenhuma cor crua entrou.
- `bunx vitest run` e `oj typecheck -b --noEmit` como gate.

## 6. Registro de decisões
(começa vazio — preencha numerado)

## 7. Proibições
- Não editar `src/content/*`, `src/components/site/*`, `src/styles.css`, `src/hooks/*`.
- Não criar rota nova nem editar `src/routes/*`.
- Não instalar dependência.
- Não perguntar ao usuário. Não usar `oc`/monitor. Não marcar o roadmap central.

# prd-project2-s1 — Abertura, tese e lago

## 1. Decisões técnicas que você segue
- Stack fixo: TanStack Start + React 19 + Tailwind v4. **Nenhum pacote novo.**
- Cores só por token: `bg-paper`, `bg-sand`, `bg-moss`, `bg-moss-deep`, `bg-clay`,
  `bg-brass`, `bg-water`, `bg-water-deep`, `bg-paper-deep`, `bg-brass-deep`,
  `border-line`, `text-foreground`, `text-on-deep`, `text-muted-foreground`,
  `text-clay`, `text-brass`, `text-moss`, `text-line`, `font-display`, `font-sans`,
  `font-mono`.
- **Proibido** `text-white`, `bg-black`, `bg-[#...]` ou qualquer cor crua.
- Imagens só via `ImageFrame` e só com caminho de `src/content/images.ts` (`IMG`).
- Você **não** escreve em `src/`. Escreva em
  `.opencode/work/sub/s1/out/src/sections/home/<arquivo>.tsx`.

## 2. Contratos que você consome
```ts
Container({ className?, children })
Section({ id?, className?, children, tone?: "paper"|"sand"|"deep"|"water", rings? })
SectionLabel({ children, accent?, className?, index? })          // index = nº de registro
Reveal({ children, delay?, className? })
MaskedLines({ lines: ReactNode[], as?: "h1"|"h2"|"h3"|"h4", className?, delay?, stagger? })
Counter({ to: number, decimals?, prefix?, suffix?, className?, duration? })
MagneticButton({ children, className?, strength? })
ParallaxLayer({ children, distance?, className? })
RippleLines({ className?, rings? })
ContourLines({ className?, rings? })
Marquee({ items: ReactNode[], className? })
ImageFrame({ src, alt, className?, eager?, ratio?, caption? })
FishIcon({ className? })
// @/components/site/icons/
HookIcon({ className? }) FloatIcon({ className? }) LeadIcon({ className? })
ReelIcon({ className? }) CompassIcon({ className? }) CastIcon({ className? })
// @/hooks/
useReveal(threshold?) => { ref, revealed }
useScrollProgress(distance?) => number
// @/content/
IMG, SITE, WHATSAPP_MESSAGES, whatsapp, SPECIES, SPECIES_NOTE
```

Classes CSS prontas: `.type-eyebrow`, `.type-data`, `.type-figure`, `.type-lead`,
`.display-wonk`, `.kenburns`, `.register-col`.
Escala Tailwind: `text-eyebrow`, `text-data`, `text-lead`, `text-h3`, `text-h2`,
`text-h1`, `text-figure`.

## 3. Escopo por fase e aceite

### Fase 1 — `Opening.tsx`
Abertura em tela cheia sobre `IMG.heroLake` com `eager` e `kenburns`.
- O `<h1>` sai de `MaskedLines` (`as="h1"`), em `font-display`, peso leve,
  `clamp(3rem,9vw,8.5rem)`, linha ~0.92, com `.display-wonk`.
- Rótulo `SectionLabel accent` com "Pesqueiro São Francisco · Campinas".
- Os dois CTAs (WhatsApp e link para `/pesca`) envolvidos em `MagneticButton`.
- A camada de fundo em `ParallaxLayer` — nunca o parallax na imagem direta.
- Indicador de rolagem na base, em `font-mono`.
**Aceite:** exatamente um `<h1>`; imagem com `eager`; sem cor crua; nenhum
`useEffect` próprio de scroll (use `ParallaxLayer`).

### Fase 2 — `Thesis.tsx`
Bloco de tese sobre `tone="sand"`.
- Os três numerais viram `Counter`: "Mais de duas décadas" continua em texto
  (não é número), `{SPECIES.length}` vira `Counter to={6}`, e o 4,5 vira
  `Counter to={4.5} decimals={1}` seguido de "avaliações no Google".
- `RippleLines` como camada decorativa adicional.
- Imagem `IMG.morningMist` em `ImageFrame`, com `alt` descritivo.
**Aceite:** nenhum número exato de anos; "4,5" acompanhado de "avaliações no
Google"; `SPECIES_NOTE` não é obrigatória aqui; sem cor crua.

### Fase 3 — `TheLake.tsx`
Seção do lago em duas colunas com coluna esquerda sticky.
- `tone="paper"`.
- Cada espécie com número de registro em `font-mono` (01…06), `FishIcon` ou um dos
  ícones novos, nome em `font-display` e nota em `font-sans`, cada uma em `Reveal`
  com stagger de 80ms.
- `SPECIES_NOTE` visível.
- `Marquee` com os nomes das espécies separado por `FishIcon`, mantido.
**Aceite:** as 6 espécies renderizadas a partir do array `SPECIES` (não copiadas à
mão); `Marquee` presente; `SPECIES_NOTE` visível; a coluna sticky continua sticky
(não coloque `overflow-hidden` na seção).

## 4. Casos de borda
- `useScrollProgress` e `ParallaxLayer` devolvem 0 com `prefers-reduced-motion`; não
  adicione transição própria que continue animando.
- `Reveal`, `MaskedLines` e `Counter` já tratam reduced-motion; não reimplemente.
- Texto longo não pode estourar em 375px: use `clamp()` e `max-w-*`.

## 5. Tools e skills
- `code--write` para os três arquivos na pasta de espera.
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

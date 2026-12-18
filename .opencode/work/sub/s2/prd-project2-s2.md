# prd-project2-s2 — Serviços, cardápio e um dia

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
  `.opencode/work/sub/s2/out/src/sections/home/<arquivo>.tsx`.

## 2. Contratos que você consome
```ts
Container({ className?, children })
Section({ id?, className?, children, tone?: "paper"|"sand"|"deep"|"water", rings? })
SectionLabel({ children, accent?, className?, index? })
Reveal({ children, delay?, className? })
MaskedLines({ lines: ReactNode[], as?, className?, delay?, stagger? })
Counter({ to, decimals?, prefix?, suffix?, className?, duration? })
MagneticButton({ children, className?, strength? })
ParallaxLayer({ children, distance?, className? })
RippleLines({ className?, rings? })
ContourLines({ className?, rings? })
ImageFrame({ src, alt, className?, eager?, ratio?, caption? })
MenuList({ sections, className? })
WhatsAppButton({ message, children, variant?: "solid"|"outline"|"clay", className? })
FishIcon({ className? })
// @/components/site/icons/
HookIcon FloatIcon LeadIcon ReelIcon CompassIcon CastIcon   // todos ({ className? })
// @/content/
IMG, SITE, WHATSAPP_MESSAGES, whatsapp, SERVICES, MENU_SECTIONS, MENU_NOTE
```

Classes CSS prontas: `.type-eyebrow`, `.type-data`, `.type-figure`, `.type-lead`,
`.display-wonk`, `.register-col`.
Escala Tailwind: `text-eyebrow`, `text-data`, `text-lead`, `text-h3`, `text-h2`,
`text-h1`, `text-figure`.

## 3. Escopo por fase e aceite

### Fase 1 — `Services.tsx`
Banda escura (`tone="deep"`), primeiro grande contraste depois do lago.
- Título em `MaskedLines`.
- Os três cartões vêm de `SERVICES` (map, nunca copiados à mão), com `ImageFrame`,
  número de registro em `font-mono`, título em `font-display` e `Link` real para
  `service.to`.
- Hover com deslocamento discreto da imagem.
**Aceite:** 3 serviços mapeados de `SERVICES` · cada um com link real · sem cor crua ·
o texto de `service.blurb` continua sendo o texto do conteúdo.

### Fase 2 — `MenuHighlight.tsx`
Banda areia (`tone="sand"`).
- Coluna de texto com `IMG.woodStove` em `ImageFrame` e a ressalva de ilustração
  mantida.
- `MenuList sections={MENU_SECTIONS}` mantido.
- `MENU_NOTE` visível (o `MenuList` já a renderiza).
**Aceite:** ressalva de preço na tela · `MENU_SECTIONS` renderizado do array ·
link para `/cardapio` presente · sem cor crua.

### Fase 3 — `DayInLife.tsx`
Banda papel (`tone="paper"`).
- Os 5 momentos continuam `06:00 / 09:00 / 12:00 / 15:00 / 18:00`, com a hora em
  `font-mono`.
- `IMG.handsRod` e `IMG.coffeeTable` entram como apoio visual da linha do tempo.
- `WhatsAppButton` com `WHATSAPP_MESSAGES.reserva` mantido.
- A nota `SITE.hoursNote` continua visível.
**Aceite:** timeline 06:00–18:00 com os 5 momentos · `SITE.hoursNote` visível ·
sem cor crua.

## 4. Casos de borda
- `MaskedLines`, `Reveal`, `Counter` e `ParallaxLayer` já tratam reduced-motion; não
  reimplemente.
- Em 375px a grade de 5 momentos vira coluna única; use `grid` responsivo.
- Não use `overflow-hidden` em uma seção que tenha filho sticky.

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

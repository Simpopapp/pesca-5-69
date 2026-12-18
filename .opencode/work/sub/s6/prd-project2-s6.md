# prd-project2-s6 — Casca: cabeçalho e rodapé

## 1. Decisões técnicas que você segue
- Stack fixo: TanStack Start + React 19 + Tailwind v4. **Nenhum pacote novo.**
- Cores só por token: `bg-paper`, `bg-sand`, `bg-moss`, `bg-moss-deep`, `bg-clay`,
  `bg-brass`, `bg-water`, `bg-water-deep`, `bg-paper-deep`, `bg-brass-deep`,
  `border-line`, `text-foreground`, `text-on-deep`, `text-muted-foreground`,
  `text-clay`, `text-brass`, `text-moss`, `text-line`, `font-display`, `font-sans`,
  `font-mono`.
- **Proibido** `text-white`, `bg-black`, `bg-[#...]` ou qualquer cor crua.
- Você **não** escreve em `src/`. Escreva em
  `.opencode/work/sub/s6/out/src/components/site/<arquivo>.tsx`.

## 2. Contratos que você consome
```ts
Link, useRouterState                      // @tanstack/react-router
Container({ className?, children })
SectionLabel({ children, accent?, className?, index? })
Reveal({ children, delay?, className? })
MagneticButton({ children, className?, strength? })
ContourLines({ className?, rings? })
RippleLines({ className?, rings? })
WhatsAppButton({ message, children, variant?, className? })
FishIcon({ className? })
// @/components/site/icons/
HookIcon FloatIcon LeadIcon ReelIcon CompassIcon CastIcon
// @/content/
SITE, whatsapp, WHATSAPP_MESSAGES, HOURS, HOURS_PLATE_ORDER, formatHours
// @/lib/utils
cn(...)
```

Classes CSS prontas: `.type-eyebrow`, `.type-data`, `.type-figure`, `.type-lead`,
`.display-wonk`, `.register-col`.

**Atenção:** `ScrollProgress` e `PageFade` já estão montados em
`src/routes/__root.tsx`. **Não** os renderize de novo no header.

## 3. Escopo por fase e aceite

### Fase 1 — `SiteHeader.tsx`
- Mesmas 6 rotas de `NAV`: `/`, `/pesca`, `/cardapio`, `/eventos`, `/galeria`,
  `/contato`.
- Marca à esquerda com `FishIcon` e o nome em `font-display`, rótulo secundário em
  `font-mono`.
- Nav de desktop com sublinhado que cresce no hover e estado ativo em `text-clay`.
- CTA de WhatsApp à direita (`WHATSAPP_MESSAGES.reserva`), envolvido em
  `MagneticButton`.
- Botão mobile com `aria-expanded` e `aria-controls`, painel com transição de altura.
- O header continua `sticky top-0 z-50`.
**Aceite:** 6 rotas na navegação · `aria-expanded` no botão mobile · CTA de WhatsApp ·
sem cor crua · nenhum `ScrollProgress` duplicado.

### Fase 2 — `SiteFooter.tsx`
- Banda `bg-moss-deep text-on-deep` com `ContourLines` de fundo.
- Quatro blocos: marca + intro, endereço + mapa, horário, fale com a gente + navegação.
- Rótulos de bloco em `font-mono` (`.type-eyebrow`), com `text-brass`.
- Barra inferior com `SITE.hoursNote` e `SITE.priceNote`.
**Aceite:** telefone, endereço, horários e as 4 rotas de rodapé presentes ·
`SITE.hoursNote` e `SITE.priceNote` visíveis · sem cor crua.

## 4. Casos de borda
- O header é renderizado pelo `__root`, fora do `PageFade`: não dependa de rota.
- Em 375px o painel mobile não pode criar scroll horizontal.
- Sobre `bg-moss-deep` use `text-on-deep`; nunca `text-white`.

## 5. Tools e skills
- `code--write` para os dois arquivos na pasta de espera.
- `rg` para conferir que nenhuma cor crua entrou.
- `bunx vitest run` e `oj typecheck -b --noEmit` como gate final.

## 6. Registro de decisões
(começa vazio — preencha numerado)

## 7. Proibições
- Não editar `src/**`, `src/routes/*`, `src/styles.css`, `src/content/*`,
  `src/hooks/*`, nem os demais componentes de `src/components/site/*`.
- Não adicionar, remover ou renomear rota da navegação.
- Não instalar dependência.
- Não perguntar ao usuário. Não usar `oc`/monitor. Não marcar o roadmap central.

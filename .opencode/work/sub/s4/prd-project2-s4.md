# prd-project2-s4 — Rotas internas A: pesca e cardápio

## 1. Decisões técnicas que você segue
- Stack fixo: TanStack Start + React 19 + Tailwind v4. **Nenhum pacote novo.**
- Cores só por token: `bg-paper`, `bg-sand`, `bg-moss`, `bg-moss-deep`, `bg-clay`,
  `bg-brass`, `bg-water`, `bg-water-deep`, `bg-paper-deep`, `bg-brass-deep`,
  `border-line`, `text-foreground`, `text-on-deep`, `text-muted-foreground`,
  `text-clay`, `text-brass`, `text-moss`, `text-line`, `font-display`, `font-sans`,
  `font-mono`.
- **Proibido** `text-white`, `bg-black`, `bg-[#...]` ou qualquer cor crua.
- Você **não** escreve em `src/`. Escreva em
  `.opencode/work/sub/s4/out/src/routes/<arquivo>.tsx`.
- O `head()` de cada rota continua com título, descrição, og:title, og:description,
  og:type e twitter:card próprios.

## 2. Contratos que você consome
```ts
createFileRoute("/pesca")({ head: () => ({ meta: [...] }), component: ... })
PageHero({ eyebrow, title, lead, image, alt, index? })   // já reformulado, não edite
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
MenuList({ sections, className? })
WhatsAppButton({ message, children, variant?, className? })
FishIcon({ className? })
// @/components/site/icons/
HookIcon FloatIcon LeadIcon ReelIcon CompassIcon CastIcon
// @/content/
IMG, SITE, WHATSAPP_MESSAGES, SPECIES, SPECIES_NOTE, MENU_SECTIONS, MENU_NOTE, FAQ
```

Classes CSS prontas: `.type-eyebrow`, `.type-data`, `.type-figure`, `.type-lead`,
`.display-wonk`, `.register-col`.

## 3. Escopo por fase e aceite

### Fase 1 — `pesca.tsx`
Ordem congelada: PageHero → Como funciona → Espécies → Valores de referência →
O que levar → Dúvidas.
- `PageHero` com `index="01"`.
- "Como funciona": 3 passos com número de registro em `font-mono` e ícone novo por
  passo (`CompassIcon`, `ReelIcon`, `HookIcon`).
- "Espécies": `tone="sand"`, cada espécie com número em mono e ícone.
- "Valores de referência": os dois cartões com `~R$ 100` e `~R$ 80` e a
  `SITE.priceNote` visível.
- "O que levar": 4 itens com `LeadIcon` / `FloatIcon`.
- "Dúvidas": os 4 primeiros itens de `FAQ` em `<details>`, como hoje.
- CTA final: `WhatsAppButton` com `WHATSAPP_MESSAGES.pesca` + telefone.
**Aceite:** um `<h1>` · `head()` completo · `SPECIES_NOTE` visível · `SITE.priceNote`
visível · CTA de contato · sem cor crua.

### Fase 2 — `cardapio.tsx`
Ordem congelada: PageHero → Sabores para dividir → No balcão → Confirmar cardápio.
- `PageHero` com `index="02"`.
- `MenuList sections={MENU_SECTIONS}` mantido.
- "No balcão": `IMG.grill` e `IMG.woodStove`.
- `MENU_NOTE` visível em `aside`.
- CTA final: `WhatsAppButton` com `WHATSAPP_MESSAGES.cardapio` + telefone.
**Aceite:** um `<h1>` · `head()` completo · `MENU_NOTE` visível · CTA de contato ·
sem cor crua.

## 4. Casos de borda
- `MaskedLines`, `Reveal`, `Counter` e `RippleLines` já tratam reduced-motion.
- Nenhuma seção nova, nenhum bloco removido, nenhuma frase de ressalva apagada.
- Em 375px nada pode estourar horizontalmente.

## 5. Tools e skills
- `code--write` para os dois arquivos na pasta de espera.
- `rg` para conferir que nenhuma cor crua entrou.
- `bunx vitest run` e `oj typecheck -b --noEmit` como gate final.

## 6. Registro de decisões
(começa vazio — preencha numerado)

## 7. Proibições
- Não editar `src/**`, `src/components/*`, `src/styles.css`, `src/content/*`,
  `src/hooks/*`, `src/routes/__root.tsx`, `src/routes/index.tsx`.
- Não criar rota nova nem mudar o caminho das existentes.
- Não instalar dependência.
- Não perguntar ao usuário. Não usar `oc`/monitor. Não marcar o roadmap central.

# prd-project2-s5 — Rotas internas B: eventos, galeria e contato

## 1. Decisões técnicas que você segue
- Stack fixo: TanStack Start + React 19 + Tailwind v4. **Nenhum pacote novo.**
- Cores só por token: `bg-paper`, `bg-sand`, `bg-moss`, `bg-moss-deep`, `bg-clay`,
  `bg-brass`, `bg-water`, `bg-water-deep`, `bg-paper-deep`, `bg-brass-deep`,
  `border-line`, `text-foreground`, `text-on-deep`, `text-muted-foreground`,
  `text-clay`, `text-brass`, `text-moss`, `text-line`, `font-display`, `font-sans`,
  `font-mono`.
- **Proibido** `text-white`, `bg-black`, `bg-[#...]` ou qualquer cor crua.
- Você **não** escreve em `src/`. Escreva em
  `.opencode/work/sub/s5/out/src/routes/<arquivo>.tsx`.
- O `head()` de cada rota continua com título, descrição, og:title, og:description,
  og:type e twitter:card próprios.

## 2. Contratos que você consome
```ts
createFileRoute("/eventos")({ head: () => ({ meta: [...] }), component: ... })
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
HoursPlate({ className? })
MapPanel({ className? })
WhatsAppButton({ message, children, variant?, className? })
FishIcon({ className? })
// @/components/site/icons/
HookIcon FloatIcon LeadIcon ReelIcon CompassIcon CastIcon
// @/content/
IMG, SITE, WHATSAPP_MESSAGES, GALLERY, GALLERY_NOTE
```

Classes CSS prontas: `.type-eyebrow`, `.type-data`, `.type-figure`, `.type-lead`,
`.display-wonk`, `.register-col`.

## 3. Escopo por fase e aceite

### Fase 1 — `eventos.tsx`
Ordem congelada: PageHero → Para que serve → O que a gente prepara → Como reservar →
Vamos combinar.
- `PageHero` com `index="03"` e `IMG.dockBoat`.
- "Para que serve": 4 cartões com número de registro em `font-mono`.
- "O que a gente prepara": `dl` mantido.
- "Como reservar": 3 passos com ícones novos.
- "Vamos combinar": `WhatsAppButton` com `WHATSAPP_MESSAGES.eventos` + `HoursPlate`,
  com o aviso de que a mensagem inicia uma conversa e não garante reserva.
**Aceite:** um `<h1>` · `head()` completo · aviso de reserva visível · CTA · sem cor crua.

### Fase 2 — `galeria.tsx`
Ordem congelada: PageHero → Cada canto, uma pausa → Fora da galeria → Quer conhecer.
- `PageHero` com `index="04"`.
- Os 5 itens de `GALLERY` em `ImageFrame`, legenda em `font-mono`.
- "Fora da galeria": `IMG.liveMusic` e `IMG.grill`.
- `GALLERY_NOTE` visível com `role="note"`.
**Aceite:** um `<h1>` · `head()` completo · 5 itens do array · `GALLERY_NOTE` visível ·
sem cor crua.

### Fase 3 — `contato.tsx`
Ordem congelada: PageHero → telefone + WhatsApp + HoursPlate → MapPanel.
- `PageHero` com `index="05"` e `IMG.treesPath`.
- Telefone em `font-display` grande, WhatsApp em `MagneticButton`.
- `HoursPlate` e `MapPanel` mantidos.
**Aceite:** um `<h1>` · `head()` completo · mapa embutido · placa de horários ·
sem cor crua.

## 4. Casos de borda
- `MaskedLines`, `Reveal`, `Counter` e `RippleLines` já tratam reduced-motion.
- Nenhuma seção nova, nenhum bloco removido, nenhuma frase de ressalva apagada.
- Em 375px nada pode estourar horizontalmente.

## 5. Tools e skills
- `code--write` para os três arquivos na pasta de espera.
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

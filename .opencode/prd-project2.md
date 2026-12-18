# PRD — project2 · Reformulação de UX/UI, tipografia e identidade visual

> Fonte do "quê / por quê": `project2.md`.
> Este arquivo define o "como" e os critérios de aceite.
> O registro de progresso é `roadmap-proj2.md`.
>
> **Congelado por ordem explícita do planejamento:** a ordem dos 10 blocos da home,
> as 6 rotas internas, o conteúdo afirmativo de `src/content/*` e todas as ressalvas
> de dado não confirmado. Nada neste PRD reabre esse conteúdo.

---

## 0. Leitura do planejamento

O pedido tem quatro verbos e um travão.

| Verbo do usuário | O que significa neste projeto |
|---|---|
| "reformular completamente o uxui" | trocar o **sistema** visual, não rearranjar seções soltas |
| "tipografia" | criar hierarquia e contraste onde hoje existe uma voz só |
| "identidade visual" | tornar o site reconhecível mesmo sem o nome escrito em lugar nenhum |
| "experiência do usuário / engajado durante toda a leitura" | dar motivo para continuar rolando a cada tela |
| "mais imagens ilustrativas e elementos dopaminérgicos" | recompensa visual distribuída ao longo da página, não concentrada no hero |

**Travão:** "sem tirar a seriedade dos tópicos nem alterar a estrutura narrativa".
Isso significa: a reforma é de **superfície e comportamento**, nunca de **ordem ou
afirmação**. Um bloco que hoje diz "confirme o preço por telefone" continua dizendo
isso, com a mesma palavra.

Consequência prática: nenhuma fase deste roadmap move, remove, funde ou reescreve um
bloco. Todas as fases trocam *como* o bloco aparece.

---

## 1. Diagnóstico pericial do estado atual

Cada item abaixo foi lido no código, não inferido.

### 1.1 Tipografia — uma voz vestida de três

- Só duas famílias existem (`src/styles.css` l.27-28): `Fraunces` para display e
  `Archivo` para texto. Não há terceira voz para dados, etiquetas ou números.
- Todo título de seção repete o mesmo molde:
  `font-display text-[clamp(...)] font-light leading-[...] tracking-[-0.025em]`.
  Aparece em `Thesis` l.20, `TheLake` l.22, `Services` l.14, `MenuHighlight` l.16,
  `DayInLife` l.22, `GalleryStrip` l.13, `Visit` l.16, `Faq` l.22, `Voices` l.14.
  Oito seções, uma frase tipográfica.
- A etiqueta `text-[0.6875rem] uppercase tracking-[0.18em]` se repete mais de trinta
  vezes no site inteiro, sempre em `Archivo`, sempre em cinza.
- Os números que deveriam ser os picos visuais da página — `4,5` e `6` em `Thesis`
  l.46-62, e `4,5` em `Voices` l.18 — estão em Fraunces light, sem `tabular-nums`,
  sem peso, sem contraste com o texto ao lado.
- `font-variation-settings: "opsz" 120` está fixo em `h1..h4` (l.201) e os eixos
  `SOFT` e `WONK` do Fraunces, que existem na fonte, nunca são usados.

**Veredito:** não falta fonte, falta **escala**. A página inteira grita no mesmo
volume.

### 1.2 Cor — a página é bege do início ao fim

- Das 10 seções da home, 6 são `bg-paper` ou `bg-sand`
  (`Thesis`, `TheLake`, `Services`, `MenuHighlight`, `DayInLife`, `GalleryStrip`,
  `Visit`, `Faq`). `bg-moss-deep` aparece 2 vezes (`Opening`, `Voices`).
- `--water` (oklch 0.52 0.075 195) e `--brass` estão definidos mas quase não aparecem
  em superfície — `brass` só no rodapé e `water` em nenhuma.
- `GrainOverlay` opera a `opacity: 0.045` (l.281): a textura existe mas não é vista.

**Veredito:** não há ritmo. Sem alternância de fundo, o olho não tem em que se apoiar
e a página vira um bloco só.

### 1.3 Assinatura gráfica — a melhor ideia do projeto está em uma seção

- `ContourLines`, as curvas de batimetria que dão nome ao sistema ("Águas de São
  Francisco"), é renderizada **uma vez**, em `Thesis` l.12.
- A família de ícones tem **um** membro: `FishIcon`.
- Não existe nenhuma ilustração SVG de isca, anzol, boia, chumbada, carretel ou
  ondulação — o repertório visual de um pesqueiro reduzido a um peixe.

### 1.4 Movimento — duas coisas, repetidas

- `Reveal` (fade + translate 24px) em praticamente todo bloco.
- `kenburns` no hero e `scale(1.04)` no hover de imagem.
- Nenhum revelação mascarada, nenhum contador, nenhum parallax além do hero, nenhuma
  transição entre rotas, nenhum feedback de cursor, nenhum indicador de progresso.

**Veredito:** a página se move uma vez por bloco e depois fica parada. É isso que o
usuário sente como "sem graça".

### 1.5 Imagem — 12 arquivos para 6 rotas e 10 blocos

- `public/img/` tem 12 JPGs.
- Cinco blocos da home não têm imagem nenhuma: `Thesis`, `DayInLife`, `Voices`,
  `Faq`, `Visit`.
- `DayInLife` é uma linha do tempo de 5 momentos sem uma única imagem.

### 1.6 Casca — header e rodapé genéricos

- `SiteHeader`: barra `bg-paper/92` com nav de texto e botão "Menu". Sem indicador de
  progresso de leitura, sem CTA, sem estado ao rolar.
- `SiteFooter`: bom em conteúdo, fraco em forma — quatro colunas de texto miúdo.

---

## 2. Direção de design: "Caderno de Batimetria"

Um almanaque técnico-poético de beira d'água. A página se lê como o caderno de campo
de um pescador: anotações a lápis, números de registro, coordenadas, curvas de nível
do lago e um carimbo de latão nos momentos de recompensa.

Três regras-mãe derivam daí:

1. **Toda informação técnica é mono.** Horário, coordenada, número de registro,
   legenda de foto, valor de referência — tudo em fonte monoespaçada. Isso cria a
   sensação de "dado registrado" e libera o serifado para a emoção.
2. **Toda seção tem fundo e tem profundidade.** Nada de plano único: por cima do
   fundo, uma camada de batimetria; por baixo do conteúdo, uma camada de grão mais
   presente.
3. **Toda rolagem entrega alguma coisa.** Um número que conta, uma linha que se
   desenha, uma imagem que respira, um título que sobe por trás de uma máscara.

O que **não** é a direção: nada de gradiente roxo, nada de glassmorphism, nada de
card redondo com sombra colorida, nada de ilustração 3D.

---

## 3. Sistema tipográfico

### 3.1 Três vozes

| Voz | Fonte | Uso |
|---|---|---|
| Display | `Fraunces` (já carregada) | títulos, números de destaque, citações |
| Texto | `Archivo` (já carregada) | parágrafos, botões, navegação |
| Registro | **`Space Mono`** (nova) | etiquetas, coordenadas, horários, números de item, legendas, notas |

`Space Mono` entra por `<link>` no `head()` de `src/routes/__root.tsx`, no mesmo
padrão de `FONT_HREF` (l.19-20). **Nenhum pacote npm novo.**

### 3.2 Tokens

Em `src/styles.css`, dentro de `@theme inline`:

```css
--font-mono: "Space Mono", ui-monospace, "SFMono-Regular", monospace;
```

Escala tipográfica como tokens de texto:

```css
--text-eyebrow: 0.6875rem;
--text-data: 0.8125rem;
--text-lead: 1.125rem;
--text-h3: clamp(1.5rem, 2.4vw, 2rem);
--text-h2: clamp(2.25rem, 4.6vw, 4.25rem);
--text-h1: clamp(3rem, 9vw, 8.5rem);
--text-figure: clamp(4rem, 11vw, 9rem);
```

### 3.3 Utilitários CSS próprios

Em `src/styles.css`, camada de utilitários:

- `.type-eyebrow` — mono, `0.6875rem`, `uppercase`, `letter-spacing: 0.22em`,
  `text-muted-foreground`.
- `.type-data` — mono, `0.8125rem`, `tabular-nums`, `text-muted-foreground`.
- `.type-figure` — display, peso 300, `tabular-nums`, `tracking-[-0.04em]`,
  `text-brass`.
- `.type-lead` — sans, `1.125rem`, `leading-relaxed`, `text-muted-foreground`.
- `.rule tick` não; usar `.rule-dotted` — borda inferior pontilhada em `--line`.

### 3.4 Regra de contraste

Toda seção precisa de **pelo menos dois saltos de escala** entre o maior e o menor
elemento de texto. Um título de 4rem ao lado de uma etiqueta de 0.6875rem é o mínimo.
Nada de "título médio + parágrafo médio".

### 3.5 Fraunces com eixos vivos

Nos títulos de maior porte, aplicar `font-variation-settings: "opsz" 144, "SOFT" 40,
"WONK" 1` via uma classe `.display-wonk`. Isso dá o caráter de letra desenhada à mão
sem trocar de fonte.

---

## 4. Sistema cromático e ritmo de fundo

### 4.1 Novos tokens

Em `:root` e `.dark`, e espelhados em `@theme inline`:

```css
--paper-deep: oklch(0.945 0.016 85);   /* papel sombreado, para camadas */
--brass-deep: oklch(0.62 0.13 88);     /* latão para texto sobre claro */
--water-deep: oklch(0.4 0.08 195);     /* água funda */
```

No tema escuro, os três correspondentes invertidos.

### 4.2 Ritmo de fundo da home (ordem congelada, cor nova)

| # | Bloco | Fundo |
|---|---|---|
| 1 | Opening | `moss-deep` (imagem) |
| 2 | Thesis | `sand` |
| 3 | TheLake | `paper` |
| 4 | Services | **`moss-deep`** ← novo |
| 5 | MenuHighlight | `sand` |
| 6 | DayInLife | `paper` |
| 7 | GalleryStrip | **`water-deep`** ← novo |
| 8 | Voices | `moss-deep` |
| 9 | Visit | `sand` |
| 10 | Faq | `paper` |

A alternância deep → claro → deep é o que quebra a monotonia bege sem inventar cor.

### 4.3 Papel de cada acento

- `clay` — ação e chamada (botões, links de CTA).
- `brass` — recompensa: números, hovers, foco, o item "de hoje".
- `water` — momentos de água: ondulações, contornos de imagem, a banda da galeria.
- `moss` — estrutura e navegação.

### 4.4 Proibição

Nenhum `text-white`, `bg-black`, `bg-[#...]` ou cor crua em componente algum. Continua
valendo o gate de `rg`.

---

## 5. Biblioteca de movimento

Novos componentes em `src/components/site/`. Todos sem props obrigatórias além das
listadas, todos com contrapartida em `prefers-reduced-motion`.

### 5.1 `MaskedLines`

`MaskedLines({ lines, className, as = "h2", delay = 0 })`

Cada linha sobe por trás de uma máscara `overflow: hidden`, com stagger de 90ms.
É o substituto do `Reveal` para títulos: em vez de aparecer, o título **emerge**.

CSS: `.masked-line { overflow: hidden }` + `.masked-line__inner { transform:
translate3d(0,110%,0); transition: transform 900ms cubic-bezier(0.22,1,0.36,1) }` +
`[data-revealed] .masked-line__inner { transform: none }`.

### 5.2 `Counter`

`Counter({ to, decimals = 0, prefix, suffix, className, duration = 1400 })`

Número que conta de 0 até `to` quando entra na viewport. Renderiza o valor final no
SSR e com `prefers-reduced-motion`; a contagem só acontece no navegador.

### 5.3 `MagneticButton`

`MagneticButton({ children, className, strength = 12 })`

Desloca o conteúdo até `strength` px na direção do cursor. Desligado em touch
(`hover: none`) e em reduced-motion.

### 5.4 `ScrollProgress`

`ScrollProgress()` — barra de 2px fixa no topo, largura = progresso da página,
cor `brass`. `aria-hidden`.

### 5.5 `RippleLines`

`RippleLines({ className, rings = 5 })` — ondulações concêntricas que se expandem em
loop lento. Substitui o fundo estático nas bandas de água.

### 5.6 `ParallaxLayer`

`ParallaxLayer({ children, distance = 60, className })` — usa `useScrollProgress` e
traduz o filho. Nunca sobre a imagem direta do hero (regra já registrada no PRD 1).

### 5.7 `PageFade`

`PageFade({ children })` — envolve o `<Outlet />` e aplica uma transição de
opacidade/translação de 240ms na montagem. Sem biblioteca de rota.

### 5.8 Grão

Subir `.grain` de `opacity: 0.045` para `0.07` e trocar `mix-blend-mode: multiply`
por `soft-light`, para que a textura sobreviva no tema escuro.

---

## 6. Ilustração e assinatura gráfica

### 6.1 Nova família de ícones

Em `src/components/site/icons/`, todos SVG `currentColor`, traço 1.4, sem preenchimento:

- `HookIcon` — anzol
- `FloatIcon` — boia
- `LeadIcon` — chumbada
- `ReelIcon` — carretel
- `CompassIcon` — rosa dos ventos
- `CastIcon` — linha lançada em arco

Mais `FishIcon`, que já existe e continua.

### 6.2 Batimetria em toda seção

`ContourLines` passa a ser renderizado em **toda** seção da home e em todo
`PageHero`, com variação de `rings` e de posição. É a costura que faz o site parecer
um sistema.

### 6.3 Margem técnica

Nas seções de fundo claro, uma coluna de registro à esquerda (em `Space Mono`):
número do bloco + coordenada curta. Decorativa, `aria-hidden`, some abaixo de `lg`.

---

## 7. Imagens

### 7.1 Novas imagens

Geradas com `lovable image generate` e salvas em `public/img/`, plugadas só por
`src/content/images.ts`:

| Chave | Arquivo | Onde entra |
|---|---|---|
| `morningMist` | `morning-mist.jpg` | Thesis |
| `handsRod` | `hands-rod.jpg` | DayInLife |
| `woodStove` | `wood-stove.jpg` | MenuHighlight |
| `childBank` | `child-bank.jpg` | Voices |
| `sunsetWater` | `sunset-water.jpg` | Visit |
| `coffeeTable` | `coffee-table.jpg` | DayInLife |
| `dockBoat` | `dock-boat.jpg` | eventos |
| `treesPath` | `trees-path.jpg` | contato |

As imagens novas **ilustram** blocos hoje nus. Nenhuma troca de uma existente e
nenhuma mudança de legenda afirmativa.

### 7.2 Tratamento

Toda imagem entra por `ImageFrame`, que já tem fallback. As novas recebem
`loading="lazy"` exceto a primeira acima da dobra.

---

## 8. Contratos de componente

### 8.1 `SectionLabel` (atualizado, retrocompatível)

Continua aceitando `{ children, accent, className }`. Passa a renderizar a etiqueta em
`Space Mono` e a aceitar `index?: string` — quando presente, mostra o número de
registro antes do traço.

### 8.2 `Section` (atualizado, retrocompatível)

Continua aceitando `{ id, className, children }`. Ganha `tone?: "paper" | "sand" |
"deep" | "water"` que aplica o fundo e a cor de texto corretos, e monta
automaticamente a camada de `ContourLines`.

### 8.3 `ImageFrame` (atualizado, retrocompatível)

Ganha `caption?: string` — quando presente, renderiza `<figcaption>` em
`Space Mono` abaixo da moldura.

### 8.4 Invariantes

Nenhum componente novo importa pacote externo. Nenhum usa cor crua. Nenhum anima sem
contrapartida em `prefers-reduced-motion`.

---

## 9. Escopo por fase e critérios de aceite

### F0 — Fundação (agente principal)

- Tokens novos em `src/styles.css` (`--font-mono`, `--paper-deep`, `--brass-deep`,
  `--water-deep`, escala de texto).
- `Space Mono` no `FONT_HREF` de `src/routes/__root.tsx`.
- Utilitários `.type-eyebrow`, `.type-data`, `.type-figure`, `.type-lead`,
  `.display-wonk`, `.masked-line`, `.ripple`, `.scroll-progress`, `.page-fade`.
- Componentes novos: `MaskedLines`, `Counter`, `MagneticButton`, `ScrollProgress`,
  `RippleLines`, `ParallaxLayer`, `PageFade`.
- Ícones novos em `src/components/site/icons/`.
- `SectionLabel`, `Section`, `ImageFrame` atualizados sem quebrar chamadas existentes.

**Aceite:** `oj typecheck -b --noEmit` limpo · `bunx vitest run` verde ·
`rg "text-white|bg-black|bg-\[#" src/components src/styles.css` vazio ·
nenhuma rota quebra · `package.json` inalterado.

### F1 — Home A: Opening, Thesis, TheLake (subagente s1)

- `Opening`: título em `MaskedLines`, etiqueta mono, CTA em `MagneticButton`,
  indicador de rolagem em mono, `ParallaxLayer` na camada de fundo.
- `Thesis`: `Counter` nos três numerais, `RippleLines` como fundo, parágrafo em
  `.type-lead`, imagem `morningMist`.
- `TheLake`: lista de espécies com número de registro em mono e ícone por espécie,
  `Marquee` mantido.

**Aceite:** exatamente um `<h1>` na home · `SPECIES.length` = 6 renderizadas do array ·
`SPECIES_NOTE` visível · nenhum número exato de anos · "4,5" acompanhado de
"avaliações no Google" · sem cor crua.

### F2 — Home B: Services, MenuHighlight, DayInLife (subagente s2)

- `Services`: banda `moss-deep`, cartões com hover de imagem e número em mono.
- `MenuHighlight`: `woodStove` na coluna de texto, `MenuList` mantido.
- `DayInLife`: `handsRod` e `coffeeTable` na linha do tempo, cada momento com hora em
  mono.

**Aceite:** 3 serviços mapeados de `SERVICES` com link real · ressalva de preço na
tela · timeline 06:00–18:00 com os 5 momentos · sem cor crua.

### F3 — Home C: GalleryStrip, Voices, Visit, Faq (subagente s3)

- `GalleryStrip`: banda `water-deep`, `RippleLines`, legendas em mono.
- `Voices`: `Counter` no 4,5, `childBank` como imagem de apoio.
- `Visit`: `sunsetWater`, `HoursPlate` e `MapPanel` mantidos.
- `Faq`: gatilhos com número de registro em mono, accordion mantido.

**Aceite:** accordion com 8 itens · mapa embutido · nota de galeria visível ·
nota de reputação visível · sem cor crua.

### F4 — Rotas internas (subagentes s4 e s5)

- s4: `pesca.tsx`, `cardapio.tsx`.
- s5: `eventos.tsx` (`dockBoat`), `galeria.tsx`, `contato.tsx` (`treesPath`).

**Aceite:** `head()` único por rota · um `<h1>` por rota · CTA de contato em todas ·
nenhuma ressalva removida · sem cor crua.

### F5 — Casca: SiteHeader e SiteFooter (subagente s6)

- Header: `ScrollProgress`, nav com sublinhado animado, CTA de WhatsApp, menu mobile
  em painel com transição.
- Footer: banda `moss-deep` com batimetria, hierarquia em mono para os rótulos.

**Aceite:** contato presente em toda rota · navegação com as 6 rotas ·
`aria-expanded` no botão mobile · sem cor crua.

### F6 — Imagens (agente principal)

- Gerar as 8 imagens da §7.1 e plugar em `src/content/images.ts`.

**Aceite:** 8 arquivos novos em `public/img/` · 8 chaves novas em `IMG` ·
alt em 100% das imagens · 0 imagem com `opacity: 0` depois de carregar.

### F7 — QA global (agente principal)

- Responsivo 375 / 768 / 1440 nas 6 rotas, sem scroll horizontal.
- `prefers-reduced-motion` ligado: nenhum elemento nasce invisível.
- Console limpo nas 6 rotas.
- Testes existentes verdes + teste novo cobrindo as invariantes do projeto 2.

**Aceite:** `bunx vitest run` verde · build OK · 0 cor crua em `src/` ·
0 console error · 0 scroll horizontal.

---

## 10. Invariantes e proibições

1. **Nenhum pacote npm novo.** Fontes por `<link>`, movimento por CSS e
   `IntersectionObserver`, ícones por SVG próprio.
2. **Nenhuma cor crua.** Só tokens.
3. **Nenhuma afirmação nova sobre o pesqueiro.** Preço, horário, espécie, reputação e
   cardápio continuam com a ressalva que já têm.
4. **Nenhum CNPJ** em campo algum do site.
5. **Nenhuma ordem de bloco alterada**, nem na home nem nas rotas.
6. **Toda animação tem contrapartida** em `prefers-reduced-motion`.
7. **Subagentes escrevem em pasta própria** (`.opencode/work/sub/s{K}/out/`) e o
   agente principal revisa e copia. Subagente não edita `src/` diretamente.
8. **`src/routeTree.gen.ts` não é editado à mão.**

---

## 11. Riscos e mitigação

| Risco | Mitigação |
|---|---|
| `MaskedLines` deixar texto invisível se o observer falhar | o estado inicial é revelado quando `IntersectionObserver` não existe ou quando há reduced-motion; gate específico no QA |
| `Counter` divergir entre SSR e navegador | renderiza o valor final no markup e só anima depois da hidratação |
| Bandas escuras quebrarem o tema escuro | tokens `--on-deep` e `--on-deep-muted` já existem; toda banda escura usa `text-on-deep` |
| Imagens novas pesarem a home | todas `lazy` exceto a primeira; nomes descritivos, sem termo publicitário |
| Reforma visual apagar uma ressalva | teste novo asserting que `priceNote`, `hoursNote`, `SPECIES_NOTE`, `MENU_NOTE` e `GALLERY_NOTE` continuam renderizados |
| Subagente editar arquivo fora do recorte | cada pacote tem dono exclusivo; o agente principal confere `git status` antes de integrar |

---

## 12. Decisões registradas

1. **Terceira voz = `Space Mono`.** Descartadas `JetBrains Mono` (ar de editor de
   código, não de caderno de campo) e `IBM Plex Mono` (neutra demais). Space Mono tem
   o traço levemente irregular que combina com Fraunces.
2. **Sem `framer-motion` nem `gsap`.** O movimento pedido cabe em CSS +
   `IntersectionObserver`, e manter zero dependência nova preserva o build edge.
3. **`Services` vira banda escura.** É o bloco mais plano da home e o que mais
   precisa de peso; escurecê-lo cria o primeiro grande contraste depois do lago.
4. **`GalleryStrip` vira banda `water-deep`.** A galeria é o momento de água da
   página; a cor existe no sistema e não era usada em superfície.
5. **Ícones novos em pasta própria** (`src/components/site/icons/`) em vez de
   poluir a raiz de `components/site/`.
6. **`Section` ganha `tone`** em vez de cada seção escrever o fundo à mão: o ritmo de
   §4.2 passa a ser declarativo e conferível.
7. **Imagens geradas, não compradas.** O briefing já registra que as fotos oficiais
   substituem as de referência na publicação; as novas entram no mesmo regime e com a
   mesma nota.

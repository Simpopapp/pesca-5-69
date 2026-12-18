# PRD — project3 · Três cenas animadas: o anzol, o fogão a lenha e o lago

> O "quê/por quê" está em `project3.md`. Este arquivo é o "como" e os critérios de aceite.
> Estrutura narrativa congelada: a ordem dos 10 blocos da home e das 6 rotas não muda
> (PRD central do project2, §0). Nada aqui reescreve uma afirmação, um preço ou uma ressalva.

---

## 0. Leitura do planejamento

`project3.md` pede três intervenções pontuais, cada uma endereçada por uma captura de tela
do próprio app, e fecha com uma definição: *"por animação, entenda geração de vídeo"*.

| # | Texto do planejamento | Leitura operacional |
|---|---|---|
| 1 | "faz um anzol descendo aqui, depois ele puxa a próxima seção" | Um dispositivo de transição: a linha desce e puxa o bloco seguinte para cima. |
| 2 | "barulho de lenha queimando no fogão, anima só essa cena com barulho" | A cena do fogão a lenha ganha movimento próprio **e** som audível. |
| 3 | "animaria o lago aqui também na primeira sessão, ou na próxima seção" | A água da abertura (ou do bloco seguinte) deixa de ser estática. |

O planejamento é explícito sobre não misturar as cenas: *"não confunda o que fazer em cada
sessão, pra isso servem as prints endereçando o local dos ajustes"*. Logo, a primeira
decisão do PRD é fixar **qual seção recebe qual cena**, e a segunda é fixar **quanto de
vídeo o ambiente consegue pagar**.

---

## 1. Estado do ambiente e restrições reais

### 1.1 As capturas não estão no sandbox

`/mnt/user-uploads` está vazio e nenhuma busca no repositório encontra os três nomes
citados (`WhatsApp Image 2026-12-18 at 17.06.34`, `…17.07.19`, `…17.08.22`). As capturas
que endereçavam os locais não viajaram com o remix.

Consequência: o endereçamento é reconstruído a partir do texto do planejamento e do
inventário de imagens em `src/content/images.ts`. A reconstrução é registrada em §2 e é
reversível — cada cena vive em um componente próprio, trocável de seção em uma linha.

### 1.2 Orçamento de créditos

`lovable credits balance` no início do remix: **1,12 crédito restante** (5,00 concedidos
no período, 3,88 usados).

Custo por segundo dos modelos de vídeo listados:

| Modelo | 360p | 720p | Observação |
|---|---|---|---|
| `google/gemini-omni-1.2-flash` | 0,0927/s | 0,278/s | 3–15 s; "plus input" |
| `bytedance/seedance-2.5` | 0,4112/s | 0,9248/s | 4–30 s |
| `google/veo-3.1-fast` | — | 0,40/s | 4/6/8 s |

Um clipe de 4 s em 360p no modelo mais barato custa ≈ 0,37 crédito. **Três clipes
custam ≈ 1,11 crédito mais o custo de entrada — acima do saldo disponível.** O orçamento
é, portanto, a restrição que decide a ordem de execução, não a ordem de desejo.

### 1.3 O que já existe e é aproveitado

- `useScrollProgress(distance)` — progresso 0..1 do scroll, já com `prefers-reduced-motion`.
- `ParallaxLayer`, `Reveal`, `RippleLines`, `ContourLines` — vocabulário de movimento da casa.
- `ImageFrame` — moldura com fallback de gradiente e `is-loaded`.
- Tokens `--water`, `--water-deep`, `--brass`, `--clay`, `--moss-deep` — nenhuma cor crua.

---

## 2. Mapeamento das três cenas (decisão registrada)

| Cena | Seção | Imagem-base | Por quê |
|---|---|---|---|
| **Lago animado** | `Opening` — a primeira seção | `IMG.heroLake` | O planejamento diz "na primeira sessão". O hero é a única água em tela cheia e já tem parallax + Ken Burns; animar a água aqui é o ganho de impacto por crédito. |
| **Anzol descendo** | fronteira `Thesis` → `TheLake` | — (SVG da casa) | É a transição em que a metáfora fecha: a linha desce pela banda de areia e puxa a seção "À beira do lago". O anzol chega à água exatamente quando a água chega. |
| **Fogão a lenha com som** | `MenuHighlight` | `IMG.woodStove` | Único fogão a lenha do site, já em moldura própria dentro do bloco "Da água à mesa". |

Nenhuma cena é duplicada em duas seções. Nenhuma seção recebe duas cenas.

---

## 3. Especificação por cena

### 3.1 Lago animado — `Opening`

- Camada de vídeo em loop, muda, `autoplay`, `playsinline`, `muted`, atrás do conteúdo,
  no lugar do `<img>` estático quando o vídeo existir.
- O `hero-lake.jpg` permanece como **pôster e fallback**: se o vídeo falhar, carregar ou
  demorar, a página mostra a foto — nunca um retângulo vazio.
- O gradiente de leitura (`from-moss-deep via-moss-deep/75`) e o `ParallaxLayer` continuam
  exatamente como estão: o texto tem de continuar legível sobre a água em movimento.
- Prompt de geração: água do lago em movimento suave, reflexos quebrando, névoa fina
  subindo da margem, câmera fixa, sem pessoas, sem texto, sem corte.

### 3.2 Anzol descendo — `Thesis` → `TheLake`

Componente novo `HookDrop`, renderizado no topo de `TheLake`, `aria-hidden`, absolutamente
posicionado atravessando a fronteira entre as duas seções.

- **Linha:** traço vertical de 1px em `--brass`, altura 0 → 100% conforme o progresso de
  entrada da seção.
- **Anzol:** SVG próprio na ponta da linha, descendo junto com ela.
- **Puxão:** quando a linha passa de ~65% do curso, o conteúdo de `TheLake` sobe de
  `translate3d(0, 28px, 0)` para `none` — é o "ele puxa a próxima seção".
- Fonte do progresso: hook novo `useSectionProgress(ref)` que mede a travessia da própria
  seção (0 quando o topo entra na viewport, 1 quando o centro chega), porque
  `useScrollProgress` mede o documento inteiro e não a seção.
- `prefers-reduced-motion`: linha já estendida, anzol no lugar, nenhum deslocamento.

### 3.3 Fogão a lenha com som — `MenuHighlight`

Componente novo `AmbientVideo`:

- Vídeo em loop mudo por padrão (política de autoplay dos navegadores).
- Botão explícito "Ouvir a lenha" / "Silenciar" com `aria-pressed`, que liga o áudio.
- Áudio: chiado de lenha queimando em loop, gerado à parte se o modelo de vídeo não
  entregar trilha.
- O `ImageFrame` atual vira o pôster do vídeo; a legenda "Imagem ilustrativa…" e o link
  "Conhecer o cardápio" permanecem intactos.
- Nenhuma autoplay com som, em nenhuma hipótese.

---

## 4. Contratos de componente

### 4.1 `useSectionProgress(ref, { offset })`
`src/hooks/use-section-progress.ts` — retorna `0..1` da travessia da seção referenciada.
Retorna `1` sob `prefers-reduced-motion` (nada nasce escondido).

### 4.2 `HookDrop`
`src/components/site/HookDrop.tsx` — sem props obrigatórias. `aria-hidden="true"`.
Não intercepta pointer events.

### 4.3 `AmbientVideo`
`src/components/site/AmbientVideo.tsx` — props: `src`, `poster`, `alt`, `audio?`,
`className?`, `ratio?`. Renderiza `<video>` com `poster`, fallback para `<img>` quando
`src` for `undefined`, e o botão de som só quando `audio` existir.

### 4.4 Chaves de conteúdo
`src/content/images.ts` ganha `heroLakeVideo`, `woodStoveVideo`, `woodStoveAudio` —
caminhos sob `public/media/`. Nenhuma seção escreve caminho solto.

---

## 5. CSS novo

Utilitários próprios em `src/styles.css`, todos com contrapartida em
`prefers-reduced-motion`:

- `.hook-line` — traço que cresce com `--hook-progress`.
- `.hook-pull` — deslocamento de entrada do conteúdo puxado.
- `.ambient-video` — recorte e encaixe do vídeo na moldura.

Proibido: cor crua (`text-white`, `bg-black`, `bg-[#…]`), `overflow: hidden` na própria
`Section`, autoplay com som.

---

## 6. Escopo por fase e critérios de aceite

### F0 — Fundação e contratos (agente principal)
- [ ] `useSectionProgress`, `HookDrop`, `AmbientVideo` criados e tipados
- [ ] Chaves de mídia em `src/content/images.ts`
- [ ] `public/media/` existente
- Gates: `oj typecheck -b --noEmit` limpo · nenhum componente importado antes de existir

### F1 — Lago animado na abertura
- [ ] Vídeo do lago gerado ou fallback CSS declarado
- [ ] `Opening` plugado sem perder parallax, gradiente e legibilidade
- Gates: pôster visível sem vídeo · h1 = 1 · 0 cor crua em `Opening.tsx`

### F2 — Anzol entre tese e lago
- [ ] `HookDrop` montado na fronteira `Thesis` → `TheLake`
- [ ] Puxão do conteúdo de `TheLake`
- Gates: `aria-hidden` · sem scroll horizontal em 375px · reduced-motion com linha estendida

### F3 — Fogão a lenha com som
- [ ] Vídeo da lenha gerado ou fallback declarado
- [ ] `AmbientVideo` no `MenuHighlight` com botão de som acessível
- Gates: `aria-pressed` no botão · nenhuma autoplay com som · ressalva de preço intacta

### F4 — QA e fechamento
- [ ] Teste novo cobrindo as invariantes do project3
- [ ] `bunx vitest run` verde · console limpo · 0 scroll horizontal em 375/768/1280
- Gates: vitest verde · typecheck limpo · 0 cor crua em `src/`

---

## 7. Invariantes e proibições

1. A ordem dos 10 blocos da home não muda.
2. Nenhuma frase, preço, horário ou ressalva é reescrito ou removido.
3. Nenhuma autoplay com som.
4. Toda cena animada tem fallback estático visível.
5. `prefers-reduced-motion` nunca deixa um elemento invisível.
6. Nenhuma cor crua.

---

## 8. Riscos e mitigação

| Risco | Mitigação |
|---|---|
| Saldo de 1,12 crédito não paga 3 clipes | Ordem de prioridade F1 → F3 → F2; F2 é SVG e não consome crédito. |
| Vídeo não carrega a tempo no hero | `poster` + `<img>` de fallback por baixo, nunca retângulo vazio. |
| Áudio inesperado irrita o visitante | Som só sob clique, com estado visível e `aria-pressed`. |
| As capturas originais apontavam outra seção | Cada cena vive em um componente próprio; mover é uma linha no `index.tsx`. |

---

## 9. Decisões registradas

1. **Mapeamento das cenas** (§2) decidido sem as capturas, por ausência delas no sandbox.
2. **Modelo de vídeo**: `google/gemini-omni-1.2-flash` — o único que cabe no saldo.
3. **Anzol em SVG, não em vídeo**: é um dispositivo de interface, não uma cena; sai mais
   nítido, mais leve e não gasta crédito.
4. **Som da lenha em arquivo separado** se o modelo não entregar trilha no clipe.
5. **Chaves de mídia só com o arquivo em disco**: `src/content/images.ts` é coberto pelo
   teste "todo caminho de IMG aponta para um arquivo que existe". Adicionar
   `heroLakeVideo` / `woodStoveVideo` / `woodStoveAudio` antes de gerar os clipes
   quebraria esse teste e faria a página apontar para arquivos ausentes. As chaves
   entram na mesma entrega dos arquivos.
6. **Geração de vídeo segurada por aprovação**: com 1,12 crédito restante, gastar o saldo
   sem a resposta do usuário é irreversível. A cena do anzol (SVG) e a estrutura das
   outras duas foram construídas sem custo; os clipes esperam a escolha do usuário.

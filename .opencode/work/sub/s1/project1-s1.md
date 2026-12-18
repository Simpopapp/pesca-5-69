# project1-s1 — Abertura, tese e lago

## Missão
Construir os três primeiros blocos da home do Pesqueiro São Francisco: a abertura que
vende o lugar em três segundos, a tese que explica por que a viagem vale a pena, e a
seção do lago que mostra o que se pesca. Esses blocos são a primeira impressão do site
e decidem se o visitante continua ou sai.

## Escopo
- `src/sections/home/Opening.tsx`
- `src/sections/home/Thesis.tsx`
- `src/sections/home/TheLake.tsx`

## Fora do escopo
- Serviços, cardápio em destaque e linha do tempo: pacote **s2**.
- Galeria, depoimentos, visita e FAQ: pacote **s3**.
- Rotas internas: pacotes **s4** e **s5**.
- `src/routes/index.tsx`, `src/routes/__root.tsx`, `src/styles.css`, `src/content/*`,
  `src/components/site/*`, `src/hooks/*`: do agente principal. Você não edita nenhum deles.

## Por quê
O planejamento central pede nível Awwwards e utilidade real. Se a abertura não responder
"o que é isso e onde fica" em três segundos, o resto do site não é lido. Se a seção do
lago não listar as espécies, o pescador — público que decide a receita — não tem motivo
para ficar.

## Princípios centrais que mais pesam aqui
- Vender o lugar, não descrever o lugar (PRD central §3.1).
- Honestidade sobre dado não confirmado (PRD central §4.11).
- Movimento com propósito e sempre com contrapartida em `prefers-reduced-motion`
  (PRD central §4.7).

## Fronteiras
**Recebe** do agente principal: os componentes de `src/components/site/*`, os hooks
`useReveal` e `useScrollProgress`, os dados de `src/content/*` e as classes CSS do
sistema. **Entrega** ao agente principal: três componentes React sem props obrigatórias,
prontos para serem montados em `src/routes/index.tsx`.

## Dono exclusivo de
- `src/sections/home/Opening.tsx`
- `src/sections/home/Thesis.tsx`
- `src/sections/home/TheLake.tsx`

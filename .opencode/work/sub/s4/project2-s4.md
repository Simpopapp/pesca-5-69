# project2-s4 — Rotas internas A: pesca e cardápio

## Missão
Reformular visualmente as rotas `/pesca` e `/cardapio` do Pesqueiro São Francisco sem
mover blocos, sem reescrever nenhuma afirmação e sem tocar em `src/`. Você entrega a
versão nova dos dois arquivos numa pasta de espera para o agente principal revisar e
copiar.

## Escopo
- `src/routes/pesca.tsx`
- `src/routes/cardapio.tsx`

## Fora do escopo
- Home: pacotes **s1**, **s2**, **s3**.
- `eventos.tsx`, `galeria.tsx`, `contato.tsx`: pacote **s5**.
- Header e footer: pacote **s6**.
- `src/components/*`, `src/styles.css`, `src/content/*`, `src/hooks/*`,
  `src/routes/__root.tsx`, `src/routes/index.tsx`: do agente principal.

## Por quê
As duas rotas mais decisivas para a receita — pescar e almoçar — hoje são listas de
texto sobre fundo bege, com a mesma tipografia da home e nenhum contraste. O
planejamento do projeto 2 pede identidade visual e engajamento também nas páginas
internas.

## Princípios centrais que mais pesam aqui
- Direção "Caderno de Batimetria" (PRD central §2): dado técnico em mono, seção com
  fundo e com profundidade.
- Estrutura narrativa congelada (PRD central §0): a ordem das seções de cada rota não
  muda.
- Ressalvas obrigatórias (PRD central §10.3): preço de referência, espécies a confirmar,
  cardápio a confirmar.

## Fronteiras
**Recebe** do agente principal: os componentes de `src/components/site/*` (incluindo
`PageHero`, já reformulado), os ícones de `src/components/site/icons/*` e os dados de
`src/content/*`.
**Entrega** ao agente principal: dois arquivos de rota escritos em
`.opencode/work/sub/s4/out/src/routes/`.

## Dono exclusivo de
- `src/routes/pesca.tsx`
- `src/routes/cardapio.tsx`

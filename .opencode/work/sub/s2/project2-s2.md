# project2-s2 — Serviços, cardápio e um dia

## Missão
Reformular visualmente os blocos 4, 5 e 6 da home do Pesqueiro São Francisco sem mover
nada, sem reescrever nenhuma afirmação e sem tocar em `src/`. Você entrega a versão
nova dos três arquivos numa pasta de espera para o agente principal revisar e copiar.

## Escopo
- `src/sections/home/Services.tsx`
- `src/sections/home/MenuHighlight.tsx`
- `src/sections/home/DayInLife.tsx`

## Fora do escopo
- Abertura, tese e lago: pacote **s1**.
- Galeria, vozes, visita e FAQ: pacote **s3**.
- Rotas internas: pacotes **s4** e **s5**.
- Header e footer: pacote **s6**.
- `src/routes/*`, `src/styles.css`, `src/content/*`, `src/components/*`, `src/hooks/*`:
  do agente principal. Você não edita nenhum deles.

## Por quê
`Services` é hoje o bloco mais plano da home: três cartões iguais sobre fundo bege,
sem contraste com o que vem antes. `DayInLife` é uma linha do tempo de cinco momentos
sem uma única imagem. O planejamento do projeto 2 pede identidade visual e engajamento
contínuo — esses dois blocos são onde a página hoje perde o leitor.

## Princípios centrais que mais pesam aqui
- Ritmo de fundo do PRD central §4.2: Services em banda escura, MenuHighlight em areia,
  DayInLife em papel.
- Estrutura narrativa congelada (PRD central §0).
- Ressalva de preço obrigatória na tela (PRD central §10.3).

## Fronteiras
**Recebe** do agente principal: os componentes de `src/components/site/*`, os ícones de
`src/components/site/icons/*` e os dados de `src/content/*`.
**Entrega** ao agente principal: três componentes React sem props obrigatórias, escritos
em `.opencode/work/sub/s2/out/src/sections/home/`.

## Dono exclusivo de
- `src/sections/home/Services.tsx`
- `src/sections/home/MenuHighlight.tsx`
- `src/sections/home/DayInLife.tsx`

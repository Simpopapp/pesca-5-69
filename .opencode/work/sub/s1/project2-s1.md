# project2-s1 — Abertura, tese e lago

## Missão
Reformular visualmente os três primeiros blocos da home do Pesqueiro São Francisco
sem mover nada, sem reescrever nenhuma afirmação e sem tocar em `src/`.
Você entrega a versão nova dos três arquivos numa pasta de espera para o agente
principal revisar e copiar.

## Escopo
- `src/sections/home/Opening.tsx`
- `src/sections/home/Thesis.tsx`
- `src/sections/home/TheLake.tsx`

## Fora do escopo
- Serviços, cardápio e um dia: pacote **s2**.
- Galeria, vozes, visita e FAQ: pacote **s3**.
- Rotas internas: pacotes **s4** e **s5**.
- Header e footer: pacote **s6**.
- `src/routes/*`, `src/styles.css`, `src/content/*`, `src/components/*`, `src/hooks/*`:
  do agente principal. Você não edita nenhum deles.

## Por quê
O planejamento do projeto 2 diz que a versão atual é "extremamente básica e sem
graça". A home inteira repete um único molde tipográfico e seis dos dez blocos têm o
mesmo fundo bege. Se a primeira tela não tiver contraste, escala e movimento, o
restante da página não é lido.

## Princípios centrais que mais pesam aqui
- Direção "Caderno de Batimetria" (PRD central §2): toda informação técnica em mono,
  toda seção com fundo e com profundidade, toda rolagem entregando alguma coisa.
- Estrutura narrativa congelada (PRD central §0): a ordem e o conteúdo não mudam.
- Honestidade sobre dado não confirmado (PRD central §10.3).

## Fronteiras
**Recebe** do agente principal: os componentes de `src/components/site/*`, os ícones
de `src/components/site/icons/*`, os hooks e os dados de `src/content/*`.
**Entrega** ao agente principal: três componentes React sem props obrigatórias,
escritos em `.opencode/work/sub/s1/out/src/sections/home/`.

## Dono exclusivo de
- `src/sections/home/Opening.tsx`
- `src/sections/home/Thesis.tsx`
- `src/sections/home/TheLake.tsx`

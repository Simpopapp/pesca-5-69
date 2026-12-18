# project1-s2 — Serviços, cardápio em destaque e um dia no pesqueiro

## Missão
Construir o miolo da home: os três serviços que explicam o que o pesqueiro oferece, o
cardápio em destaque que dá vontade de almoçar lá, e a linha do tempo de um dia inteiro
na margem. Esses blocos convertem a curiosidade da abertura em decisão de ir.

## Escopo
- `src/sections/home/Services.tsx`
- `src/sections/home/MenuHighlight.tsx`
- `src/sections/home/DayInLife.tsx`

## Fora do escopo
- Abertura, tese e lago: pacote **s1**.
- Galeria, depoimentos, visita e FAQ: pacote **s3**.
- Rotas internas: pacotes **s4** e **s5**.
- `src/routes/*`, `src/styles.css`, `src/content/*`, `src/components/site/*`,
  `src/hooks/*`: do agente principal.

## Por quê
O público chega com três dúvidas — pescar, comer e levar gente. Se as três não forem
respondidas na home, o visitante procura o telefone em outra aba. A linha do tempo existe
para transformar "horário de funcionamento" em imagem mental de um dia.

## Princípios centrais que mais pesam aqui
- Útil antes de bonito (PRD central §3.4): todo serviço leva a uma rota real.
- Honestidade sobre dado não confirmado (PRD central §4.11): cardápio sem preço fixo.
- Assimetria intencional, nunca três cards iguais (PRD central §5.3).

## Fronteiras
**Recebe** componentes de `src/components/site/*` e dados de `src/content/*`.
**Entrega** três componentes sem props obrigatórias para montagem em `index.tsx`.

## Dono exclusivo de
- `src/sections/home/Services.tsx`
- `src/sections/home/MenuHighlight.tsx`
- `src/sections/home/DayInLife.tsx`

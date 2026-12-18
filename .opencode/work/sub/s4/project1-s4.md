# project1-s4 — Rotas Pesca e Cardápio

## Missão
Transformar os stubs de `/pesca` e `/cardapio` em páginas completas: a primeira fecha a
decisão de ir pescar, a segunda fecha a decisão de almoçar lá. São as duas rotas que o
público que gasta dinheiro procura primeiro.

## Escopo
- `src/routes/pesca.tsx`
- `src/routes/cardapio.tsx`

## Fora do escopo
- Qualquer arquivo em `src/sections/home/*`: pacotes **s1**, **s2**, **s3**.
- `src/routes/eventos.tsx`, `src/routes/galeria.tsx`: pacote **s5**.
- `src/routes/index.tsx`, `__root.tsx`, `src/styles.css`, `src/content/*`,
  `src/components/site/*`, `src/hooks/*`: do agente principal.

## Por quê
O stub atual prova que a rota existe, mas não responde nada. O pescador precisa de
período, espécies e regra de retirada; quem vem comer precisa de pratos e da ressalva de
preço. Sem isso, o site é vitrine e não ferramenta.

## Princípios centrais que mais pesam aqui
- Útil antes de bonito (PRD central §3.4).
- Preço sempre com a palavra "referência" na mesma tela (PRD central §4.11).
- Um `<h1>` por rota e `head()` único (PRD central §4.8, §4.9).

## Fronteiras
**Recebe** os stubs atuais (com `head()` já correto) e os componentes de
`src/components/site/*`. **Entrega** as duas rotas completas, mantendo o `head()` existente.

## Dono exclusivo de
- `src/routes/pesca.tsx`
- `src/routes/cardapio.tsx`

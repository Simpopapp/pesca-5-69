# project1-s5 — Rotas Eventos e Galeria

## Missão
Transformar os stubs de `/eventos` e `/galeria` em páginas que fecham os dois públicos
que ainda faltam: o grupo que quer reservar (aniversário, confraternização, empresa) e o
visitante que precisa ver o lugar antes de decidir.

## Escopo
- `src/routes/eventos.tsx`
- `src/routes/galeria.tsx`

## Fora do escopo
- `src/routes/pesca.tsx`, `src/routes/cardapio.tsx`: pacote **s4**.
- Qualquer arquivo em `src/sections/home/*`: pacotes **s1**, **s2**, **s3**.
- `src/routes/index.tsx`, `__root.tsx`, `src/styles.css`, `src/content/*`,
  `src/components/site/*`, `src/hooks/*`: do agente principal.

## Por quê
Evento é o ticket mais alto do pesqueiro e hoje não tem nenhuma página. Sem ela, o dono
perde confraternização — e o site parece só um cardápio. A galeria existe para o público
que não decide sem ver.

## Princípios centrais que mais pesam aqui
- Útil antes de bonito (PRD central §3.4): a página de eventos termina em contato.
- Honestidade: nenhuma capacidade ou pacote com número inventado (PRD central §4.11).
- `head()` único e um `<h1>` por rota (PRD central §4.8, §4.9).

## Fronteiras
**Recebe** os stubs atuais (com `head()` correto) e os componentes de
`src/components/site/*`. **Entrega** as duas rotas completas mantendo o `head()`.

## Dono exclusivo de
- `src/routes/eventos.tsx`
- `src/routes/galeria.tsx`

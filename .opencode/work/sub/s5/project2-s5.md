# project2-s5 — Rotas internas B: eventos, galeria e contato

## Missão
Reformular visualmente as rotas `/eventos`, `/galeria` e `/contato` do Pesqueiro São
Francisco sem mover blocos, sem reescrever nenhuma afirmação e sem tocar em `src/`.
Você entrega a versão nova dos três arquivos numa pasta de espera para o agente
principal revisar e copiar.

## Escopo
- `src/routes/eventos.tsx`
- `src/routes/galeria.tsx`
- `src/routes/contato.tsx`

## Fora do escopo
- Home: pacotes **s1**, **s2**, **s3**.
- `pesca.tsx`, `cardapio.tsx`: pacote **s4**.
- Header e footer: pacote **s6**.
- `src/components/*`, `src/styles.css`, `src/content/*`, `src/hooks/*`,
  `src/routes/__root.tsx`, `src/routes/index.tsx`: do agente principal.

## Por quê
Essas três rotas fecham o funil — reunir um grupo, ver o lugar, chegar até aqui. Hoje
são listas de texto sobre fundo bege, com a mesma tipografia da home. O planejamento do
projeto 2 pede identidade visual e engajamento também nelas.

## Princípios centrais que mais pesam aqui
- Direção "Caderno de Batimetria" (PRD central §2).
- Estrutura narrativa congelada (PRD central §0).
- Notas obrigatórias (PRD central §10.3): `GALLERY_NOTE` na galeria, aviso de que a
  mensagem não garante reserva em eventos.

## Fronteiras
**Recebe** do agente principal: os componentes de `src/components/site/*` (incluindo
`PageHero`, já reformulado), os ícones de `src/components/site/icons/*` e os dados de
`src/content/*`.
**Entrega** ao agente principal: três arquivos de rota escritos em
`.opencode/work/sub/s5/out/src/routes/`.

## Dono exclusivo de
- `src/routes/eventos.tsx`
- `src/routes/galeria.tsx`
- `src/routes/contato.tsx`

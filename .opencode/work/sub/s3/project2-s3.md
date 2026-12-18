# project2-s3 — Galeria, vozes, visita e FAQ

## Missão
Reformular visualmente os blocos 7, 8, 9 e 10 da home do Pesqueiro São Francisco sem
mover nada, sem reescrever nenhuma afirmação e sem tocar em `src/`. Você entrega a
versão nova dos quatro arquivos numa pasta de espera para o agente principal revisar e
copiar.

## Escopo
- `src/sections/home/GalleryStrip.tsx`
- `src/sections/home/Voices.tsx`
- `src/sections/home/Visit.tsx`
- `src/sections/home/Faq.tsx`

## Fora do escopo
- Abertura, tese e lago: pacote **s1**.
- Serviços, cardápio e um dia: pacote **s2**.
- Rotas internas: pacotes **s4** e **s5**.
- Header e footer: pacote **s6**.
- `src/routes/*`, `src/styles.css`, `src/content/*`, `src/components/*`, `src/hooks/*`:
  do agente principal. Você não edita nenhum deles.

## Por quê
A galeria é o momento de água da página e hoje tem o mesmo fundo bege de seis outros
blocos. `Voices` mostra o 4,5 do Google num corpo de letra comum. `Visit` e `Faq`
existem só como texto. O planejamento do projeto 2 pede recompensa visual distribuída
até o fim da rolagem.

## Princípios centrais que mais pesam aqui
- Ritmo de fundo do PRD central §4.2: galeria em `water-deep`, vozes em banda escura,
  visita em areia, FAQ em papel.
- Estrutura narrativa congelada (PRD central §0).
- Nota de reputação e nota de galeria são obrigatórias (PRD central §10.3).

## Fronteiras
**Recebe** do agente principal: os componentes de `src/components/site/*`, os ícones de
`src/components/site/icons/*` e os dados de `src/content/*`.
**Entrega** ao agente principal: quatro componentes React sem props obrigatórias,
escritos em `.opencode/work/sub/s3/out/src/sections/home/`.

## Dono exclusivo de
- `src/sections/home/GalleryStrip.tsx`
- `src/sections/home/Voices.tsx`
- `src/sections/home/Visit.tsx`
- `src/sections/home/Faq.tsx`

# project1-s3 — Galeria, vozes, visita e FAQ

## Missão
Construir o terço final da home: a galeria que prova com imagens, a seção de vozes que
mostra o que as avaliações dizem, o bloco de visita com horário, mapa e contato, e o FAQ
que tira as últimas dúvidas. É aqui que o visitante decide ligar.

## Escopo
- `src/sections/home/GalleryStrip.tsx`
- `src/sections/home/Voices.tsx`
- `src/sections/home/Visit.tsx`
- `src/sections/home/Faq.tsx`

## Fora do escopo
- Abertura, tese e lago: pacote **s1**. Serviços, cardápio e linha do tempo: **s2**.
- Rotas internas: **s4** e **s5**.
- `src/routes/*`, `src/styles.css`, `src/content/*`, `src/components/site/*`,
  `src/hooks/*`: do agente principal.

## Por quê
Sem prova visual o site é promessa. Sem horário e mapa visíveis o cliente não vai. Sem
FAQ, ele liga para perguntar o que já estava escrito — e o dono perde tempo.

## Princípios centrais que mais pesam aqui
- Útil antes de bonito (PRD central §3.4).
- Honestidade: depoimentos são temas recorrentes, não pessoas (PRD central §4.11).
- Acessibilidade: accordion com `aria-expanded` (PRD central §4.9).

## Fronteiras
**Recebe** componentes de `src/components/site/*`, dados de `src/content/*` e o
`Accordion` do shadcn em `src/components/ui/accordion.tsx`.
**Entrega** quatro componentes sem props obrigatórias.

## Dono exclusivo de
- `src/sections/home/GalleryStrip.tsx`
- `src/sections/home/Voices.tsx`
- `src/sections/home/Visit.tsx`
- `src/sections/home/Faq.tsx`

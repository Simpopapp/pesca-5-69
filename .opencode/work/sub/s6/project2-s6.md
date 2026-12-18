# project2-s6 — Casca: cabeçalho e rodapé

## Missão
Reformular o `SiteHeader` e o `SiteFooter` do Pesqueiro São Francisco — a moldura que
aparece em todas as seis rotas — sem mudar a navegação, sem mudar o contato e sem tocar
em `src/`. Você entrega a versão nova dos dois arquivos numa pasta de espera para o
agente principal revisar e copiar.

## Escopo
- `src/components/site/SiteHeader.tsx`
- `src/components/site/SiteFooter.tsx`

## Fora do escopo
- Home: pacotes **s1**, **s2**, **s3**.
- Rotas internas: pacotes **s4** e **s5**.
- `src/routes/__root.tsx` (onde `ScrollProgress` e `PageFade` já estão montados),
  `src/styles.css`, `src/content/*`, os demais componentes: do agente principal.

## Por quê
O cabeçalho hoje é uma barra bege com texto e um botão "Menu" — não comunica progresso,
não convida a nada e não tem assinatura. O rodapé tem conteúdo bom em forma fraca.
Sendo a moldura de todas as páginas, é onde a identidade visual mais rende.

## Princípios centrais que mais pesam aqui
- Direção "Caderno de Batimetria" (PRD central §2): rótulo em mono, profundidade,
  assinatura gráfica.
- Contato presente em toda rota (PRD central §10).
- Navegação com as mesmas 6 rotas, sem adicionar nem remover nenhuma.

## Fronteiras
**Recebe** do agente principal: os componentes de `src/components/site/*`, os ícones de
`src/components/site/icons/*` e os dados de `src/content/*`.
**Entrega** ao agente principal: dois componentes escritos em
`.opencode/work/sub/s6/out/src/components/site/`.

## Dono exclusivo de
- `src/components/site/SiteHeader.tsx`
- `src/components/site/SiteFooter.tsx`

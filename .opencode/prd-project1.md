# PRD — Pesqueiro São Francisco (project1)

> Documento "COMO". Derivado de `project1.md` (o QUÊ/POR QUÊ). O roadmap executável está em `roadmap-proj1.md`.
> Este PRD é a fonte de verdade técnica e de conteúdo. Subagentes implementam contra ele; contrato errado se relata, não se improvisa.

---

## 0. Identidade e escopo

- **Projeto:** site institucional/comercial do Pesqueiro São Francisco (Campinas/SP).
- **Objetivo comercial (do planejamento):** um site que o dono do pesqueiro esteja disposto a comprar — útil para o empresário, com aparência e experiência de nível "Awwwards".
- **Estado de partida:** template TanStack Start vazio (`src/routes/index.tsx` é placeholder), tema shadcn padrão, nenhuma imagem própria, nenhuma rota de conteúdo.
- **Entrega deste remix:** site completo, multirota, responsivo, acessível, com conteúdo real do briefing e imagens próprias.
- **Fora de escopo deste remix:** backend/persistência, área administrativa, reservas online com pagamento, integração com ERPs, multi-idioma, blog.

---

## 1. Critério de sucesso (o que "pronto" significa)

Um site está pronto quando **todas** as condições abaixo forem verificáveis:

1. `GET /` renderiza a home completa, sem o placeholder `data-lovable-blank-page-placeholder`.
2. Todas as rotas listadas em §6 existem, abrem sem erro e têm `head()` próprio com título e descrição únicos.
3. Nenhum texto do site afirma como certo um dado marcado como "a confirmar" no briefing (§4.11).
4. O site funciona em 375px, 768px e 1440px sem sobreposição, corte ou scroll horizontal.
5. `prefers-reduced-motion: reduce` desativa todas as animações e o conteúdo continua integralmente legível.
6. Teclado percorre toda a página: skip link, foco visível em todos os interativos, nenhuma armadilha de foco.
7. Contraste de texto ≥ 4.5:1 (corpo) e ≥ 3:1 (título grande) sobre o fundo real.
8. `bunx vitest run` passa; `oj typecheck -b --noEmit` passa; o build não registra erro em `/tmp/observability/build-errors.log`.
9. LCP da home < 2.5s em throttling "Fast 3G" simulado (medição Playwright com cache frio).
10. Um visitante decide em ≤ 8 segundos: o que é o lugar, onde fica, quando abre, como falar com o pesqueiro.

---

## 2. Público e jobs-to-be-done

| Persona | Job principal | O que precisa na primeira tela |
|---|---|---|
| Pescador amador (homem/casal, 30-60, Campinas e RMC) | "Vale a pena ir hoje?" | espécies, preço de referência, horário de hoje, como chegar |
| Família com crianças | "É lugar seguro e agradável pra todo mundo?" | ambiente, comida, estacionamento, fotos reais |
| Grupo de amigos / confraternização | "Consigo reservar pra 15 pessoas?" | eventos, capacidade, contato direto |
| O próprio dono (comprador do site) | "Isso me traz cliente e me representa?" | marca forte, dados corretos, canal de contato óbvio |

**Consequência de produto:** o telefone/WhatsApp e "como chegar" aparecem em todas as rotas, no cabeçalho e no rodapé — nunca só no fim de uma página.

---

## 3. Princípios de produto (herdados do planejamento)

1. **Vender o lugar, não descrever o lugar.** Cada seção responde a uma dúvida de quem vai decidir ir.
2. **Honestidade sobre dado não confirmado.** Preço, horário, cardápio e reputação vêm com marcação visível de "a confirmar".
3. **Nível Awwwards por ofício, não por efeito.** Direção de arte própria, tipografia com caráter, ritmo editorial, movimento com propósito.
4. **Útil antes de bonito.** Se um dado que o cliente procura não está a um clique, o site falhou.
5. **Sem dependências novas sem necessidade real.** O que já está no `package.json` resolve.

---

## 4. Decisões técnicas

### 4.1 Stack (fixado, não negociável)
- TanStack Start v1 + React 19 + Vite, roteamento file-based em `src/routes`.
- Tailwind CSS v4 via `src/styles.css` (`@theme inline`, valores em `oklch`).
- shadcn/ui já instalado em `src/components/ui` — reutilizar, não recriar.
- `lucide-react` para ícones; `sonner` para toasts se necessário.
- **Proibido:** `react-router-dom`, Edge Functions, bibliotecas de animação novas (GSAP/Framer), bibliotecas de slider novas (embla já existe e é a única permitida).

### 4.2 Roteamento
- Uma rota por arquivo em `src/routes`. `routeTree.gen.ts` é gerado — ninguém edita.
- Layout compartilhado (header/footer) vive em `src/routes/__root.tsx` ao redor do `<Outlet />`, não em rota de layout separada.
- Toda rota criada na mesma leva em que algum `Link` passa a apontar para ela.

### 4.3 Sem backend — contato por canal direto
- **Decisão:** nenhum banco de dados, nenhuma função de servidor, nenhuma autenticação neste remix.
- **Justificativa:** o canal real deste negócio é telefone/WhatsApp. Um formulário que "some" numa caixa postal piora a conversão; um clique que abre a conversa com o dono melhora.
- **Implementação:** `wa.me` com mensagem pré-preenchida por contexto (pesca / cardápio / eventos), e `tel:` para o telefone.
- **Quando revisitar:** se o dono pedir caixa de reservas com registro, ativar Lovable Cloud e criar tabela `contatos` — fora do escopo atual.

### 4.4 Imagens
- **Decisão:** gerar imagens próprias com `lovable image generate` (modelo padrão `openai/gpt-image-2.5-flare`, qualidade `low`/`medium`) e salvar em `public/img/`.
- Orçamento: ~12 imagens ≈ 1,4 créditos, dentro do saldo (4,00) e abaixo do limiar de aprovação (5 créditos).
- **Contrato de caminho:** `public/img/<nome>.jpg`. O módulo `src/content/gallery.ts` é a única fonte de caminhos; nenhuma seção escreve caminho de imagem solto.
- **Fallback obrigatório:** todo `<img>` vive dentro de `ImageFrame`, que pinta um fundo de gradiente do sistema de design enquanto a imagem carrega e se a imagem falhar. O site não pode nunca mostrar um buraco branco.
- **Proibido:** hotlink de imagens de terceiros (Facebook, Instagram, Restaurant Guru) — direitos e quebra de layout.

### 4.5 Tipografia
- **Display:** Fraunces (variável, eixos `opsz`, `wght`, `SOFT`, `WONK`) — caráter editorial e quente, nada de fonte genérica.
- **Texto e rótulos:** Archivo.
- Carregadas por `<link>` no `head()` de `src/routes/__root.tsx` (regra do harness: fontes web nunca em `@import` dentro de `src/styles.css`), com `preconnect` e `display=swap`.
- Classes utilitárias registradas em `@theme`: `--font-display`, `--font-sans`.

### 4.6 Design tokens
- Toda cor nova entra como variável em `:root` e `.dark` em `oklch`, e é registrada em `@theme inline` como `--color-*`.
- **Proibido em componentes:** `text-white`, `bg-black`, `bg-[#...]`, qualquer cor crua. Só tokens.
- Raios: usar a escala já existente (`--radius-*`).

### 4.7 Movimento
- Hook próprio `useReveal` (IntersectionObserver) + componente `<Reveal>`; sem biblioteca nova.
- Parallax do hero: `requestAnimationFrame` + `transform: translate3d`, nunca `top`/`left`.
- Ken Burns no hero: animação CSS de 24s, `alternate`, `will-change: transform`.
- Marquee de espécies: keyframes CSS de `translateX`, duplicando a lista para loop contínuo.
- **Tudo** sob `@media (prefers-reduced-motion: reduce)` → sem transform, sem animação, conteúdo visível.

### 4.8 SEO e metadados
- Cada rota de conteúdo tem `head()` próprio: `title`, `description`, `og:title`, `og:description`, `og:type=website`, `twitter:card=summary_large_image`.
- **Sem `og:image`/`twitter:image` neste remix:** as imagens são assets locais (caminho relativo) e o projeto ainda não tem URL publicada; o harness fornece a captura. Registrar isso como decisão, não como esquecimento.
- `__root.tsx` troca os metadados genéricos ("Lovable App") pelos do pesqueiro.
- `lang="pt-BR"` no `<html>`.

### 4.9 Acessibilidade
- `<a class="skip-link">` para o conteúdo principal, visível em foco.
- Um `<h1>` por rota; hierarquia de títulos sem saltos.
- Accordion de FAQ com `aria-expanded`/`aria-controls` (usar o `accordion.tsx` do shadcn, que já traz isso).
- Todo `<img>` com `alt` descritivo real (não decorativo vazio, exceto textura).
- Área de toque mínima 44×44px nos controles do cabeçalho mobile.

### 4.10 Performance
- `loading="lazy"` + `decoding="async"` + `width`/`height` explícitos em toda imagem abaixo da dobra; a imagem do hero é `eager` e `fetchpriority="high"`.
- Nenhum novo pacote em `package.json`.
- Fonte: no máximo 2 famílias, com subsets padrão.

### 4.11 Política de dado não confirmado
- O briefing marca como não confirmados: preços, horários em feriados, cardápio atual, espécies disponíveis, anos de tradição (22 vs 25), CNPJ.
- **Tratamento no site:**
  - Preços exibidos como "a partir de R$ 100 · valor de referência, confirme em contato".
  - Horários com nota fixa: "Horários sujeitos a alteração em feriados e eventos."
  - Cardápio com cabeçalho: "Itens mais pedidos — o cardápio do dia é confirmado por telefone."
  - "Anos de tradição" escrito como **"mais de duas décadas"**, nunca um número exato.
  - CNPJ **não** aparece no site.
- **Aceite:** nenhum número de preço aparece sem a palavra de ressalva na mesma tela.

---

## 5. Sistema de design — "Águas de São Francisco"

Direção: **almanaque editorial à beira d'água**. Papel quente, verde-musgo profundo, terracota e latão. Linhas de contorno de batimetria como assinatura gráfica. Grão de filme sutil. Nada de gradiente roxo sobre branco.

### 5.1 Paleta (tokens, `oklch`)

| Token | Light | Uso |
|---|---|---|
| `--paper` | `oklch(0.975 0.012 85)` | fundo geral |
| `--sand` | `oklch(0.925 0.026 85)` | blocos alternados |
| `--ink` | `oklch(0.24 0.028 150)` | texto |
| `--muted-foreground` | `oklch(0.48 0.025 150)` | texto secundário |
| `--moss` | `oklch(0.40 0.085 158)` | primário, botões, links |
| `--moss-deep` | `oklch(0.28 0.070 160)` | fundo escuro de seção |
| `--clay` | `oklch(0.56 0.145 47)` | acento, destaque, régua |
| `--brass` | `oklch(0.74 0.135 88)` | detalhe fino, ícones |
| `--water` | `oklch(0.52 0.075 195)` | gráfico de lago, hover |
| `--line` | `oklch(0.86 0.020 85)` | filetes |

Dark (noite no lago): `--paper` → `oklch(0.17 0.030 160)`, `--ink` → `oklch(0.95 0.012 85)`, `--moss` → `oklch(0.72 0.090 158)`, `--moss-deep` → `oklch(0.13 0.028 162)`, `--clay` → `oklch(0.68 0.140 47)`, `--line` → `oklch(0.32 0.020 160)`.

### 5.2 Tipografia

| Papel | Fonte | Peso | Tamanho (desktop) |
|---|---|---|---|
| H1 de abertura | Fraunces | 300-400, `opsz` alto | clamp(3rem, 9vw, 8.5rem) |
| H2 de seção | Fraunces | 400 | clamp(2.25rem, 4.5vw, 4rem) |
| H3 | Fraunces | 500 | 1.75rem |
| Corpo | Archivo | 400 | 1.0625rem / 1.7 |
| Rótulo | Archivo | 500, uppercase, `letter-spacing: .18em` | 0.6875rem |
| Numeral destacado | Fraunces | 300 | clamp(3rem, 7vw, 6rem) |

### 5.3 Grid e ritmo
- Container: `max-width: 84rem`, padding lateral `clamp(1.25rem, 5vw, 4rem)`.
- Seção: `padding-block: clamp(5rem, 12vw, 11rem)`.
- Grade base de 12 colunas; assimetria intencional (7/5, 5/7, 8/4), nunca três cards iguais no mesmo eixo.

### 5.4 Textura e assinatura
- **Grão:** overlay SVG `feTurbulence` fixo, `opacity: .045`, `pointer-events: none`, `mix-blend-mode: multiply`.
- **Batimetria:** SVG de curvas de nível concêntricas, traço `--line`, usadas como fundo de seções e como elemento que se desenha no scroll (`stroke-dasharray`/`dashoffset`).
- **Filete terracota:** régua horizontal de 2px em `--clay` abrindo cada seção, com o rótulo da seção à esquerda.

### 5.5 Componentes de movimento
- `Reveal`: entrada com `translateY(24px)` + `opacity`, `duration: 700ms`, `cubic-bezier(.22,1,.36,1)`, stagger de 80ms entre irmãos.
- `Marquee`: 40s por ciclo, pausa no hover.
- `ImageFrame`: `aspect-ratio` fixo + `object-fit: cover` + zoom de 1.04 no hover do card.

---

## 6. Arquitetura de informação

| Rota | Título | Função |
|---|---|---|
| `/` | Pesqueiro São Francisco | vender o lugar e levar a contato |
| `/pesca` | Pesque-pague | decidir a pesca: como funciona, espécies, valores |
| `/cardapio` | Cardápio | decidir a comida |
| `/eventos` | Eventos e confraternizações | decidir reservar para grupo |
| `/galeria` | Galeria | provar com imagens |
| `/contato` | Contato e como chegar | converter |

Navegação do cabeçalho: Pesqueiro · Pesca · Cardápio · Eventos · Galeria · Contato.

---

## 7. Contratos compartilhados (onda 0 — escritos pelo agente principal)

Nada em onda 1 importa de dentro de outro pacote. Tudo que é comum vive aqui.

### 7.1 Conteúdo — `src/content/`
- `site.ts` → `SITE`: `name`, `tagline`, `phone` (`"(19) 3025-1704"`), `phoneHref`, `whatsapp(number, message)`, `address`, `addressShort`, `cep`, `coords {lat,lng}`, `mapsUrl`, `instagram`, `facebook`, `hours[] {day, open, closed}`, `hoursNote`, `priceNote`.
- `species.ts` → `SPECIES: Species[]` com `{ name, note }` — Tambaqui, Tilápia, Catfish, Pintado, Pacu, Dourado.
- `menu.ts` → `MENU_SECTIONS: MenuSection[]` com `{ title, items: {name, note, price?}[] }`.
- `services.ts` → `SERVICES: Service[]` com `{ slug, title, blurb, image, to }`.
- `reviews.ts` → `REVIEWS: Review[]` com `{ quote, source, metric? }`.
- `faq.ts` → `FAQ: { q, a }[]`.
- `gallery.ts` → `GALLERY: { src, alt, caption, span }[]` e `HERO_IMAGE`.
- `hours.ts` → `todayHours(date)` devolvendo o horário do dia corrente (usado no cabeçalho).

### 7.2 Componentes — `src/components/site/`
`Container`, `Section`, `SectionLabel`, `Reveal`, `GrainOverlay`, `ContourLines`, `FishIcon`, `Marquee`, `ImageFrame`, `MenuList`, `HoursPlate`, `MapPanel`, `WhatsAppButton`, `PageHero`, `SiteHeader`, `SiteFooter`.

Assinaturas fixas (props):
- `Section({ id?, className?, children })`
- `SectionLabel({ children, accent? })`
- `Reveal({ children, delay?, as? })`
- `ImageFrame({ src, alt, className?, eager?, ratio? })`
- `WhatsAppButton({ message, children, variant? })`
- `PageHero({ eyebrow, title, lead, image, alt })`

### 7.3 Hooks
- `src/hooks/use-reveal.ts` → `useReveal()` (IntersectionObserver, uma instância por página).
- `src/hooks/use-scroll-progress.ts` → `useScrollProgress()` (0..1 do hero).

---

## 8. Escopo por fase e critérios de aceite

### F0 — Fundação (agente principal)
Tokens em `styles.css`, fontes em `__root.tsx`, metadados, `content/*`, `components/site/*` base, hooks.
**Aceite:** `tsgo`/`oj typecheck` limpo; `bunx vitest run` verde; `/` ainda renderiza (placeholder tolerado só nesta fase).

### F1 — Home A: abertura, tese, lago
`src/sections/home/` → `Opening.tsx`, `Thesis.tsx`, `TheLake.tsx`.
**Aceite:** h1 único; hero com imagem eager + parallax; contorno que se desenha; marquee de 6 espécies; nada de cor crua.

### F2 — Home B: serviços, cardápio, dia
`Services.tsx`, `MenuHighlight.tsx`, `DayInLife.tsx`.
**Aceite:** 3 serviços com imagem e link real; lista de menu com pontilhado e ressalva de preço; linha do tempo 06:00→18:00.

### F3 — Home C: galeria, vozes, visita, FAQ
`GalleryStrip.tsx`, `Voices.tsx`, `Visit.tsx`, `Faq.tsx`.
**Aceite:** grade assimétrica com lazy; 3 depoimentos com fonte; placa de horários com quarta destacada; mapa; FAQ em accordion acessível.

### F4 — Rotas internas
`pesca.tsx`, `cardapio.tsx`, `eventos.tsx`, `galeria.tsx`, `contato.tsx`.
**Aceite:** cada uma com `head()` único, h1 próprio, CTA de contato, e nenhum dado não confirmado sem ressalva.

### F5 — Imagens
Gerar e plugar as ~12 imagens em `public/img/`.
**Aceite:** nenhum `ImageFrame` em estado de fallback na home e em `/contato`; `alt` presente em 100%.

### F6 — QA global
Responsivo 375/768/1440, teclado, contraste, reduced-motion, testes, build.
**Aceite:** §1 itens 4-10 verificados com evidência (screenshots + saída de comando).

---

## 9. Casos de borda e testes esperados

1. `todayHours()` com quarta-feira → `closed: true`, e a placa mostra "Fechado".
2. `whatsapp()` com mensagem contendo acento e `&` → URL corretamente codificada (`encodeURIComponent`).
3. `hours.ts` não pode depender de fuso do servidor em SSR → usar horário local do navegador dentro de `useEffect`/`useHydrated`, nunca no render inicial.
4. Imagem faltando → `ImageFrame` mantém o aspecto e mostra o gradiente, sem layout shift.
5. `prefers-reduced-motion` → nenhum `transform` pendente; conteúdo com `opacity: 1`.
6. Rota inexistente → 404 do `__root` com link para `/`.
7. Nenhum link interno aponta para rota que não existe (o typecheck do TanStack pega isso).

Testes em `src/test/`: `content.test.ts` (horários, whatsapp, ressalva de preço, espécies = 6), `routing.test.tsx` (existente, mantido).

---

## 10. Gates

- **Por fase:** typecheck + vitest + inspeção do arquivo entregue.
- **Globais:** build sem erro em `build-errors.log`; Playwright em 3 larguras com screenshots; varredura de cor crua (`rg "bg-\[#|text-white|bg-black" src/`) vazia; varredura de placeholder (`data-lovable-blank-page-placeholder`) vazia; contagem de `head()` com título único = número de rotas.

---

## 11. Riscos

| Risco | Mitigação |
|---|---|
| Dado não confirmado publicado como fato | §4.11 + teste de ressalva |
| Site bonito e inútil (sem contato óbvio) | CTA no cabeçalho e rodapé de toda rota |
| Inchaço de dependências | proibição em §4.1; gate de `package.json` inalterado |
| Animação que quebra acessibilidade | reduced-motion obrigatório + teste |
| Imagens geradas fora do tom da marca | prompt de direção de arte única, revisão visual antes de plugar |

---

## 12. Registro de decisões

1. **Sem backend.** Contato por WhatsApp/telefone; Lovable Cloud fica para um remix futuro se o dono pedir reservas registradas.
2. **Sem `og:image`.** Assets locais e projeto não publicado; omitir em vez de usar URL relativa ou de placeholder.
3. **"Mais de duas décadas"** em vez de 22 ou 25 anos.
4. **CNPJ fora do site.**
5. **Fraunces + Archivo** como par tipográfico; nenhuma fonte default de interface.
6. **Imagens geradas** (não hotlink) — ~1,4 créditos do saldo de 4,00.
7. **Sem pacote novo de animação/slider**; movimento feito com CSS + IntersectionObserver próprio.
8. **Preços sempre com a palavra "referência"** na mesma tela.
9. **Subagentes entregam código, o agente principal aplica.** Os cinco pacotes da onda 1
   devolveram o conteúdo integral fora do repositório (regra de sandbox do ambiente). A
   integração — aplicar, conferir contra o aceite e rodar os gates — ficou com o agente
   principal, conforme a observação 4 do `plan.md`.
10. **`ImageFrame` confere `img.complete` no mount.** Imagem servida pelo SSR ou já em
    cache termina antes de o React anexar `onLoad`; sem essa checagem a moldura fica com
    `opacity: 0` para sempre.
11. **Token `--on-deep` para texto sobre superfície escura.** `--paper` inverte no tema
    escuro e deixaria texto escuro sobre fundo escuro em `bg-moss-deep`.
12. **Overlay do hero é gradiente** (`from-moss-deep via/75 to/35`): um sólido de 80%
    escondia completamente a fotografia de fundo.
13. **Cadência vertical das rotas internas apertada** em `PageHero` para eliminar a faixa
    vazia entre a abertura e a primeira seção.

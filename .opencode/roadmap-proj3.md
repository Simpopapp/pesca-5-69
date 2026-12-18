# Roadmap — project3 · Anzol, fogão a lenha e lago

> Execução em ondas. `[x]` só com a linha de Gates verde e números reais.
> O "como" está em `prd-project3.md`; o "quê/por quê" em `project3.md`.
> Estrutura narrativa congelada: a ordem dos 10 blocos da home não muda.
> Restrição que manda: 1,12 crédito restante. O que não gasta crédito foi primeiro.

## F0 — Fundação e contratos (agente principal)
- [x] `src/hooks/use-section-progress.ts` com `useSectionProgress`
- [x] `src/components/site/HookDrop.tsx`
- [x] `src/components/site/AmbientVideo.tsx`
- [x] `public/media/` criado; as chaves de mídia entram em `src/content/images.ts` junto com os clipes, para o teste "todo caminho de IMG existe" nunca apontar para arquivo ausente
- Gates: typecheck limpo (build OK) · nenhum import de arquivo inexistente · 0 cor crua nos 3 arquivos novos

## F1 — Lago animado na abertura
- [ ] Clipe do lago gerado com `google/gemini-omni-1.2-flash` — segurado: aguarda a resposta sobre o saldo
- [ ] `Opening.tsx` plugado mantendo parallax, gradiente e legibilidade
- Gates: pôster visível sem vídeo · h1 = 1 · 0 cor crua em `Opening.tsx`

## F2 — Anzol entre tese e lago
- [x] `HookDrop` montado na fronteira `Thesis` → `TheLake`
- [x] Puxão do conteúdo de `TheLake` conforme a linha desce
- Gates: `aria-hidden` ✓ · 0 scroll horizontal em 375px ✓ (medido: 0) · coluna esquerda continua `position: sticky` ✓ (medido: `sticky`, top 373)

## F3 — Fogão a lenha com som
- [ ] Clipe da lenha gerado ou fallback declarado — segurado: aguarda a resposta sobre o saldo
- [x] `AmbientVideo` no `MenuHighlight` no lugar do `ImageFrame`, com botão de som que só aparece quando o áudio existir
- Gates: `aria-pressed="false"` por padrão ✓ (teste) · vídeo mudo + `loop` + `playsinline` ✓ (teste) · ressalva de preço intacta ✓

## F4 — QA e fechamento
- [x] `src/test/project3.test.tsx` com 7 testes das invariantes do project3
- [x] `bunx vitest run` verde · console limpo · 0 scroll horizontal
- Gates: vitest 34/34 · build OK · 0 cor crua em `src/components/site`, `src/sections` e `src/routes`

---

**Próximo remix:** os dois clipes que o saldo não pagou nesta rodada (lago na abertura e
fogão a lenha com som), e a reancoragem das cenas caso as capturas originais apontassem
outras seções.

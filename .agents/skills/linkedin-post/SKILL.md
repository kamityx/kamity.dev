---
name: linkedin-post
description: Destilar artigos do kamity.dev em posts curtos, humanos e sem jargão corporativo para o LinkedIn, acompanhados do vídeo MP4 e link no 1º comentário.
---

# LinkedIn Post (`kamity.dev`)

Leia [docs/voice-and-style.md](../../../docs/voice-and-style.md) antes de escrever qualquer rascunho. Complementa a skill global `linkedin-devlog` com o fluxo específico do blog.

## 1. Regras de conteúdo

1. **Baseado no artigo real:** leia `src/content/posts/YYYY-MM-DD-<slug>.mdx` e extraia o problema principal, a solução concreta e o trade-off/bug real — zero números ou fatos inventados.
2. **Clareza para qualquer dev (e não só de games):** se o post usar termos de nicho (`setor 32x32`, `deltas por dimensão`, `macro-setores`), explique em poucas palavras logo na primeira menção (ex.: *"blocos de 32x32 quadrados (tiles)"*, *"camada separada só com as alterações de cada instância"*).
3. **Tamanho e ritmo:** 8–15 linhas, 3–4 parágrafos curtos e desiguais. Termine quando o ponto técnico fechar.
4. **Texto plano:** nunca use Markdown (`**bold**`, `` `code` ``, `#`) no corpo para copiar e colar. Zero emojis por padrão. 2–4 hashtags no final.
5. **Anti-IA:** confira o checklist de `docs/voice-and-style.md` (0 `—`, 0 falsos contrastes, 0 buzzwords corporativas, Teste do Café).

## 2. Entrega completa

Entregue sempre em 3 blocos prontos:
1. **Corpo do post** (limpo, sem link externo para não perder alcance no feed).
2. **Texto do 1º comentário** com a URL canônica **com barra final** (verifique `HTTP/2 200` antes de recomendar publicar):
   `https://kamity.dev/posts/<slug>/`
3. **Caminho do vídeo MP4** pronto para anexar (`videos/out/<slug>.mp4`), quando existir cena Revideo correspondente.

Se o usuário editar o rascunho e publicar, ofereça adicionar a versão final ao **Living Voice Log** em `docs/voice-and-style.md`.

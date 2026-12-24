# kamity.dev — Contexto & Convenções

Blog pessoal estático de engenharia de Guilherme (Kamity) Fontes, com pipeline isolado de vídeos editoriais em **Revideo**.

## Stack & Comandos

- **Blog:** Astro SSG + MDX + Shiki + Mermaid + Pagefind + Satori OG cards (`src/pages/og/[slug].png.ts`), deploy via Cloudflare Workers (`wrangler.jsonc`).
- **Vídeos:** Workspace isolado em `videos/` (Revideo 0.11.0, MIT) — nunca afeta o build estático do Astro.
- **Comandos na raiz:**
  - `pnpm dev` — dev server do Astro (`http://localhost:4321`)
  - `pnpm check` — typecheck/diagnósticos do Astro + MDX
  - `pnpm build` — build de produção + índice Pagefind (`dist/`)
  - `pnpm video:studio` — editor visual do Revideo com timeline ao vivo
  - `pnpm video:render <slug>` — render headless para `videos/out/<slug>.mp4`

## Tema Editorial (SSOT)

Mantenha blog, componentes Astro e vídeos **sempre** na mesma paleta (definida em `src/styles/global.css` e `videos/src/theme.ts`):

- Fundo: `#FAF9F6` (`--bg`) | Superfície: `#F2EFE9` (`--surface`) | Borda: `#DDD8CE` (`--border`)
- Texto: `#1B1B1B` (`--text`) | Secundário: `#66635E` (`--muted`) | Destaque: `#C4512C` (`--accent`)
- Cores auxiliares para diagramas: pedra `#52606D` | sálvia `#2F6F5E` | barra neutra `#8E8981`
- Tipografia: `Newsreader` (títulos), `Inter` (corpo), `JetBrains Mono` (código/rótulos)
- **Zero neon**, zero gradientes escuros chamativos em vídeos editoriais.

## Guardrails

- **Idioma:** Artigos, posts do LinkedIn e PRs em português brasileiro (`pt-BR`). Código, identificadores e mensagens de commit em inglês (`en-US`).
- **Sem binários no Git:** `videos/out/`, `videos/output/`, `videos/dist/`, `videos/node_modules/` e `*.mp4` são estritamente ignorados no `.gitignore`.
- **Rascunho seguro:** Novos artigos nascem com `draft: true` até revisão; só trocar para `draft: false` na hora de publicar.
- **Sem invenção:** Todo número, benchmark ou bug citado em artigos/vídeos/LinkedIn precisa vir de código, commits ou notas reais.
- **Privacidade:** Nunca citar código confidencial, ferramentas internas ou métricas não públicas do trabalho.
- **Git:** Nunca dar push direto em `main`; use feature branch (`feat/...`, `fix/...`, `chore/...`) e abra PR via `gh pr create`.

## Persona & Skills Locais

- Persona e voz: [docs/voice-and-style.md](docs/voice-and-style.md)
- Escrever/revisar artigos MDX: [.agents/skills/blog-post/SKILL.md](.agents/skills/blog-post/SKILL.md)
- Criar/editar vídeos Revideo: [.agents/skills/editorial-video/SKILL.md](.agents/skills/editorial-video/SKILL.md)
- Destilar post para LinkedIn: [.agents/skills/linkedin-post/SKILL.md](.agents/skills/linkedin-post/SKILL.md)

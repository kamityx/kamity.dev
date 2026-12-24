---
name: blog-post
description: Escrever, revisar e publicar artigos MDX no kamity.dev seguindo o schema do Astro, o tom dev-pra-dev e os componentes visuais do tema.
---

# Blog Post (`kamity.dev`)

Leia [docs/voice-and-style.md](../../../docs/voice-and-style.md) antes de redigir ou editar qualquer artigo.

## 1. Arquivo, slug e frontmatter

- Salve em `src/content/posts/YYYY-MM-DD-<slug>.mdx`.
- A URL final remove o prefixo de data (`src/lib/posts.ts`): `https://kamity.dev/posts/<slug>/` (sempre com barra final para evitar `307`).
- Campos do schema (`src/content.config.ts`): `title`, `description`, `pubDate`, `tags`, opcional `series: { name, order }`, opcional `faq`, `draft: true` por padrão.
- **Nunca use `<Tipo>` cru dentro de strings do YAML `faq`** (ex.: `Box<[Option<Tile>; 1024]>`). Previewers MDX interpretam `<Tile>` como tag JSX e quebram a compilação; descreva em texto simples no YAML e use backticks/code blocks no corpo.

## 2. Estrutura e estilo

- Abertura direta no problema real (2–3 linhas), sem introdução genérica.
- Seções curtas com código real, um diagrama (`mermaid` ou componente `.astro` interativo) e pelo menos um `<Callout title="Trade-off que aceitei">`.
- Linguagem leve, dev pra dev, explicando termos de nicho na primeira menção.
- Use `monstro`/`criatura` (não `bicho`) e `área vazia` (não `cave` solto).

## 3. Componentes interativos de comparação (`Antes / Depois`)

- Reaproveite sempre as variáveis CSS de `src/styles/global.css` (`--bg`, `--surface`, `--border`, `--text`, `--muted`, `--accent`, `--mono`, `--sans`) para funcionar em light e dark mode.
- **Regra obrigatória:** no estado **Antes** (`data-mode="before"`), **oculte** a barra/métrica do **Depois** — só revele as duas barras juntas quando o usuário alternar para **Depois**.
- Respeite `prefers-reduced-motion`.

## 4. Validação e publicação

- Preview local: `pnpm dev` (nunca confie em previewer MDX genérico do editor, pois ele falha ao tentar compilar imports `.astro`).
- Antes de publicar: troque `draft: true` para `draft: false` somente quando aprovado.
- Rode `pnpm check && pnpm build` e confirme que `/posts/<slug>/index.html`, `/posts/<slug>.md`, `/og/<slug>.png` e o índice Pagefind foram gerados.
- Após merge da PR, confirme `HTTP/2 200` em `https://kamity.dev/posts/<slug>/`.

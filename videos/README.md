# Vídeos (`kamity.dev` — Revideo)

Workspace isolado com **Revideo** (fork MIT do Motion Canvas) para produzir vídeos semanais no tema editorial do `kamity.dev` (`#FAF9F6`, `#F2EFE9`, `#C4512C`, `Newsreader` + `Inter` + `JetBrains Mono`). Não afeta o build estático do Astro.

```text
videos/
├── src/
│   ├── theme.ts                         # Cores e tipografia (fonte única)
│   ├── components/
│   │   └── Editorial.tsx                # Moldura de caderno, marca d'água e barra de progresso
│   ├── projects/
│   │   └── <slug>.ts                    # Config de resolução, FPS e cenas
│   ├── scenes/
│   │   └── <slug>.tsx                   # Animação daquele post (sintaxe yield*)
│   └── render.ts                        # Render headless via @revideo/renderer
└── out/                                 # MP4s renderizados (gitignored)
```

## Comandos (na raiz de `kamity.dev`)

- **Abrir editor visual com timeline no navegador (hot reload):**
  ```bash
  pnpm video:studio
  ```
- **Renderizar `.mp4` headless direto pelo terminal:**
  ```bash
  pnpm video:render tile-palette-antes-depois
  ```

Os arquivos `.mp4` saem em `videos/out/<slug>.mp4` e nunca entram no Git.

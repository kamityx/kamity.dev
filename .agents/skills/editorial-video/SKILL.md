---
name: editorial-video
description: Criar e renderizar vídeos editoriais curtos (MP4 1280x720) no tema do kamity.dev usando o workspace Revideo isolado em videos/.
---

# Editorial Video (`kamity.dev` — Revideo)

Use sempre o workspace isolado `videos/` (MIT, zero impacto no build estático do Astro).

## 1. Arquivos obrigatórios

- Importe paleta e tipografia exclusivamente de `videos/src/theme.ts` (zero neon, zero cores hard-coded fora do tema).
- Reutilize `EditorialChrome` e `ProgressRail` de `videos/src/components/Editorial.tsx`.
- Crie:
  - `videos/src/scenes/<slug>.tsx`
  - `videos/src/projects/<slug>.ts`
- Saída sempre em `videos/out/<slug>.mp4` (gitignored). **Nunca commite `.mp4`.**

## 2. Regras de layout e animação no Revideo 0.11.0 (lições verificadas)

1. **Curvas suaves:** use `<Path data="M x1 y1 C x1 cy1, x2 cy2, x2 y2" />` (Bézier cúbica). **Não** use `<Spline>` em curvas longas — Catmull-Rom distorce/cria bojo.
2. **Contadores exatos:** **não** use `text={() => ...}` com arrow function em `Layout layout={false}` nem `tween(0.01, () => count += 1)` (dispara em sub-frames e acumula errado). Pré-compute os valores por etapa em um array e atualize com `ref().text("...", 0)` dentro do `yield*` para garantir exatidão até no scrubbing do `pnpm video:studio`.
3. **Barras de progresso:** **não** coloque `offset={[-1, 0]}` no `<Rect>` container externo quando posicionar a barra interna em `x={-width/2}`. Centralize o container pai e ancore apenas a barra interna com `offset={[-1, 0]}`.
4. **Pills e badges:** sempre use `layout alignItems="center" justifyContent="center"` no `<Rect>` da pill para manter o texto centralizado horizontal e verticalmente.
5. **Rótulos sobre linhas:** envolva textos que cruzam setas em `<Rect fill={THEME.surface} zIndex={2}>` para nenhuma linha cortar a leitura.
6. **Cenas Antes vs. Depois:** na cena **Antes**, nunca exiba a barra ou métrica **Depois**. Reserve a comparação lado a lado para a cena final.
7. **Comparação final:** posicione rótulo, barra e valor numérico no **mesmo `y`** explícito (com `offset={[-1, 0]}` à esquerda e `offset={[1, 0]}` à direita) para alinhamento vertical exato.
8. **TypeScript:** mantenha `skipLibCheck: true`, `src/env.d.ts` (`declare module '*?scene'`) e tipagem explícita `const anims: ThreadGenerator[] = [...]` ao montar arrays de animações.

## 3. Fluxo de verificação (obrigatório)

1. `pnpm --dir videos typecheck` -> deve passar com `0 errors`.
2. `pnpm video:render <slug>` -> gera `videos/out/<slug>.mp4`.
3. **Inspeção visual real dos frames** (verifique abertura, meio do Antes, curvas do Depois, contadores numéricos e alinhamento das pills/barras na cena final).
4. Para ajuste fino interativo: `pnpm video:studio`.

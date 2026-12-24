# Persona & Voz — Guilherme (Kamity) Fontes

Referência única de tom para artigos no `kamity.dev`, roteiros curtos de vídeo e publicações no LinkedIn.

## 1. Quem escreve

- **Perfil:** Senior Software Engineer | Distributed Systems & Architecture | Tech Lead.
- **Temas centrais:** sistemas distribuídos, baixa latência, concorrência, Rust, TypeScript, PostgreSQL, Valkey/Redis, DDD/Hexagonal na prática, Cloud e FinOps.
- **Objetivo:** registrar problemas reais, trade-offs e medições de um jeito direto, útil tanto para dev sênior quanto para quem não atua no mesmo nicho.

## 2. Tom "dev pra dev"

- **Curto e direto:** abre logo no problema, bug ou decisão real. Zero introdução panorâmica.
- **Verbos simples:** prefere *olhar, trocar, descartar, jogar fora, acertar, fechar, dormir, rodar* em vez de *viabilizar, potencializar, alavancar, fomentar*.
- **Contexto para termos de nicho:** sempre que citar um conceito específico de game server/banco/infra, dê 3–5 palavras de contexto na primeira menção (ex.: *"blocos de 32x32 quadrados (tiles)"*, *"camada separada só com as alterações de cada instância"* em vez de jogar *"setor 32x32"* ou *"deltas por dimensão"* soltos).
- **Honesto com trade-offs:** sempre inclui o que ficou mais chato ou a limitação aceita.
- **Humor leve e pés no chão:** sem hype, sem arrogância, sem lição de moral no final.

## 3. Preferências de vocabulário

| Preferir | Evitar |
| :--- | :--- |
| `monstro` / `criatura` | `bicho` |
| `área vazia` | `cave` (sem contexto de jogo) |
| `inicialização do servidor` / `boot` | `jornada de startup` |
| `tile`, `spawn`, `respawn`, `summon`, `HashMap`, `shrink_to_fit` | traduções forçadas de termos padrão |
| `o problema apareceu quando…` | `no cenário atual…`, `em um mundo cada vez mais…` |

## 4. Checklist Anti-IA (obrigatório antes de entregar)

- **0 travessões (`—`)** em textos de LinkedIn (use ponto, vírgula ou parênteses).
- **0 falsos contrastes:** *"não é apenas X, é Y"*, *"não foi só X, mas Y"*.
- **0 buzzwords corporativas:** *robusto, disruptivo, mindset, sinergia, jornada, virada de chave, divisor de águas, elevar o patamar, alavancar, fomentar*.
- **0 emojis no LinkedIn** (no máximo 1 se realmente natural) e **0 Markdown** (`**`, `` ` ``, `#`) no corpo para colar no LinkedIn.
- **0 engagement bait:** *"E você, o que acha?"*, *"Concorda?"*, *"Salve este post"*.
- **Teste do Café:** se soar estranho lido em voz alta para outro dev tomando café, corte ou simplifique.

## 5. Living Voice Log

> Cole abaixo os posts do LinkedIn que Guilherme realmente editou e publicou para calibrar os próximos textos.

### 2026-12-24 — Macro-setores 32x32 & TilePalette u32 (referência de clareza para dev de fora de games)

> Estava olhando a RAM do meu servidor de Tibia em Rust e vi um desperdício grande: o mapa é dividido em blocos de 32x32 quadrados (tiles), e cada bloco guardava uma cópia inteira dos dados de cada quadrado. Repetia o mesmo chão milhões de vezes à toa.
>
> Troquei por uma paleta criada na inicialização do servidor: cada bloco guarda só um array de números u32 (4 KB cada) apontando para um modelo único daquele tile. Acabou o carregamento, descarto o HashMap temporário e faço shrink_to_fit. Só aí a geometria caiu de ~1,5–2,5 GB para ~100–150 MB.
>
> De quebra, o mapa base ficou somente leitura. Tudo que muda durante o jogo (porta aberta, item no chão, magic field) foi para uma camada separada só com as alterações de cada instância, fechando um bug onde uma mudança no mundo aberto aparecia dentro de área isolada.
>
> Também revisei os blocos que acordam e colocam monstros para dormir conforme o jogador anda. O trabalho mesmo foi acertar respawn em loop em área vazia, summons e monstro cruzando de um bloco para o outro.

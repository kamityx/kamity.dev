import { Layout, Path, Rect, Txt, makeScene2D } from '@revideo/2d';
import {
  type ThreadGenerator,
  all,
  chain,
  createRef,
  easeInOutCubic,
  easeOutCubic,
  tween,
  waitFor,
} from '@revideo/core';
import { EditorialChrome, ProgressRail } from '../components/Editorial';
import { THEME } from '../theme';

type TileKind = 'a' | 'b' | 'c' | 'z';

const SEQ: Array<{ idx: number; id: number; name: string; kind: TileKind; isNew: boolean }> = [
  { idx: 0, id: 1, name: 'grama', kind: 'a', isNew: true },
  { idx: 1, id: 1, name: 'grama', kind: 'a', isNew: false },
  { idx: 2, id: 2, name: 'pedra', kind: 'b', isNew: true },
  { idx: 3, id: 1, name: 'grama', kind: 'a', isNew: false },
  { idx: 4, id: 0, name: 'None', kind: 'z', isNew: false },
  { idx: 5, id: 1, name: 'grama', kind: 'a', isNew: false },
  { idx: 6, id: 3, name: 'parede', kind: 'c', isNew: true },
  { idx: 7, id: 2, name: 'pedra', kind: 'b', isNew: false },
];

const STYLE_MAP: Record<TileKind, { fill: string; stroke: string; text: string }> = {
  a: { fill: THEME.accentSoft, stroke: THEME.accent, text: THEME.accent },
  b: { fill: THEME.stoneSoft, stroke: THEME.stone, text: THEME.stone },
  c: { fill: THEME.sageSoft, stroke: THEME.sage, text: THEME.sage },
  z: { fill: THEME.bg, stroke: THEME.borderDashed, text: THEME.muted },
};

const slotX = (i: number) => -448 + i * 128;
const palX: Record<number, number> = { 1: -332, 2: 0, 3: 332 };

export default makeScene2D('tile-palette-antes-depois', function* (view) {
  view.fill(THEME.bg);

  const railRef = createRef<Rect>();
  const s1Ref = createRef<Layout>();
  const s2Ref = createRef<Layout>();
  const s3Ref = createRef<Layout>();
  const s4Ref = createRef<Layout>();

  // Before refs
  const bBarRef = createRef<Rect>();
  const bStatRef = createRef<Txt>();
  const bGbRef = createRef<Txt>();
  const bSlotRefs = SEQ.map(() => createRef<Rect>());
  const bEdgeRefs = SEQ.map(() => createRef<Path>());
  const bCopyRefs = SEQ.map(() => createRef<Rect>());

  // After refs
  const aBarRef = createRef<Rect>();
  const aStatRef = createRef<Txt>();
  const aMbRef = createRef<Txt>();
  const aSlotRefs = SEQ.map(() => createRef<Rect>());
  const aEdgeRefs = SEQ.map(() => createRef<Path>());
  const aPalRefs: Record<number, ReturnType<typeof createRef<Rect>>> = {
    1: createRef<Rect>(),
    2: createRef<Rect>(),
    3: createRef<Rect>(),
  };
  const aPalCountRefs: Record<number, ReturnType<typeof createRef<Txt>>> = {
    1: createRef<Txt>(),
    2: createRef<Txt>(),
    3: createRef<Txt>(),
  };

  // Outro refs
  const oBeforeRef = createRef<Rect>();
  const oAfterRef = createRef<Rect>();

  let copyRunning = 0;

  view.add(
    <>
      <EditorialChrome />
      <ProgressRail barRef={railRef} />

      {/* SCENE 1: EDITORIAL INTRO */}
      <Layout ref={s1Ref} layout={false} opacity={0} y={16}>
        <Txt
          x={-540}
          y={-122}
          offset={[-1, 0]}
          text="SERVIDOR MMORPG EM RUST · NOTAS DE ENGENHARIA"
          fontFamily={THEME.fonts.mono}
          fontSize={14}
          fontWeight={600}
          fill={THEME.accent}
          letterSpacing={1.4}
        />
        <Layout layout direction="column" x={-540} y={-8} offset={[-1, 0]} gap={4}>
          <Txt
            text="Como cortei a RAM do mapa"
            fontFamily={THEME.fonts.serif}
            fontSize={68}
            fontWeight={600}
            fill={THEME.text}
            letterSpacing={-1.6}
          />
          <Layout layout direction="row" gap={16} alignItems="baseline">
            <Txt
              text="em"
              fontFamily={THEME.fonts.serif}
              fontSize={68}
              fontWeight={600}
              fill={THEME.text}
              letterSpacing={-1.6}
            />
            <Txt
              text="~15×"
              fontFamily={THEME.fonts.serif}
              fontSize={68}
              fontWeight={600}
              fontStyle="italic"
              fill={THEME.accent}
              letterSpacing={-1.6}
            />
          </Layout>
        </Layout>
        <Txt
          x={-540}
          y={114}
          offset={[-1, 0]}
          text="Troquei structs de tile repetidas por uma paleta compartilhada de IDs u32 (4 bytes por slot)."
          fontFamily={THEME.fonts.sans}
          fontSize={22}
          fill={THEME.muted}
        />
        <Rect x={-508} y={162} width={64} height={2} fill={THEME.accent} />
      </Layout>

      {/* SCENE 2: BEFORE */}
      <Layout ref={s2Ref} layout={false} opacity={0}>
        <Rect
          layout
          alignItems="center"
          justifyContent="center"
          x={-433}
          y={-258}
          width={214}
          height={32}
          radius={16}
          fill={THEME.surface}
          stroke={THEME.border}
          lineWidth={1}
        >
          <Txt
            text="ANTES · SEM PALETA"
            fontFamily={THEME.fonts.mono}
            fontSize={12.5}
            fontWeight={700}
            fill={THEME.muted}
            letterSpacing={0.9}
          />
        </Rect>
        <Txt
          ref={bStatRef}
          x={540}
          y={-258}
          offset={[1, 0]}
          text="0 cópias"
          fontFamily={THEME.fonts.mono}
          fontSize={17}
          fontWeight={700}
          fill={THEME.muted}
        />
        <Txt
          x={-540}
          y={-212}
          offset={[-1, 0]}
          text="Cada tile guarda uma cópia inteira na RAM"
          fontFamily={THEME.fonts.serif}
          fontSize={38}
          fontWeight={600}
          fill={THEME.text}
          letterSpacing={-0.6}
        />
        <Txt
          x={-540}
          y={-172}
          offset={[-1, 0]}
          text="WorldSector = Box<[Option<Tile>; 1024]>"
          fontFamily={THEME.fonts.mono}
          fontSize={15}
          fill={THEME.muted}
        />

        {/* RAM bar (centered parent so inner x=-427 maps accurately to left edge) */}
        <Txt
          x={-540}
          y={-124}
          offset={[-1, 0]}
          text="RAM"
          fontFamily={THEME.fonts.mono}
          fontSize={14}
          fontWeight={700}
          fill={THEME.muted}
        />
        <Rect
          x={-50}
          y={-124}
          width={860}
          height={20}
          radius={5}
          fill={THEME.surface}
          stroke={THEME.border}
          lineWidth={1}
        >
          <Rect
            ref={bBarRef}
            x={-427}
            offset={[-1, 0]}
            width={0}
            height={14}
            radius={3}
            fill={THEME.barMuted}
          />
        </Rect>
        <Txt
          ref={bGbRef}
          x={540}
          y={-124}
          offset={[1, 0]}
          text="~0,0 GB"
          fontFamily={THEME.fonts.mono}
          fontSize={17}
          fontWeight={700}
          fill={THEME.muted}
        />

        {/* Stage card */}
        <Rect
          x={0}
          y={82}
          width={1080}
          height={342}
          radius={12}
          fill={THEME.surface}
          stroke={THEME.border}
          lineWidth={1}
        />
        <Txt
          x={-506}
          y={-64}
          offset={[-1, 0]}
          text="Setor 32×32 (amostra de 8 slots)"
          fontFamily={THEME.fonts.mono}
          fontSize={13.5}
          fill={THEME.muted}
        />

        {/* Placeholders + arrows + slots + duplicate copies */}
        {SEQ.map((s, i) => {
          const x = slotX(i);
          const st = STYLE_MAP[s.kind];
          if (s.id !== 0) copyRunning += 1;
          const myCopy = copyRunning;
          return (
            <Layout layout={false}>
              <Rect
                x={x}
                y={-10}
                width={96}
                height={52}
                radius={8}
                fill={THEME.bg}
                stroke={THEME.border}
                lineWidth={1.4}
                lineDash={[5, 4]}
              />
              {s.id !== 0 && (
                <Rect
                  x={x}
                  y={166}
                  width={100}
                  height={92}
                  radius={9}
                  fill={THEME.bg}
                  stroke={THEME.border}
                  lineWidth={1.4}
                  lineDash={[5, 4]}
                />
              )}
              <Path
                ref={bEdgeRefs[i]}
                data={
                  s.id === 0
                    ? `M ${x} 16 L ${x} 56`
                    : `M ${x} 16 L ${x} 120`
                }
                stroke={st.stroke}
                lineWidth={s.id === 0 ? 1.8 : 2.2}
                lineDash={s.id === 0 ? [4, 4] : undefined}
                end={0}
                opacity={0}
              />
              <Rect
                ref={bSlotRefs[i]}
                x={x}
                y={-22}
                width={96}
                height={52}
                radius={8}
                fill={st.fill}
                stroke={st.stroke}
                lineWidth={1.7}
                lineDash={s.id === 0 ? [5, 4] : undefined}
                opacity={0}
              >
                <Txt
                  text={s.id === 0 ? 'None' : 'Tile'}
                  fontFamily={THEME.fonts.mono}
                  fontSize={17}
                  fontWeight={700}
                  fill={st.text}
                />
              </Rect>
              {s.id !== 0 && (
                <Rect
                  ref={bCopyRefs[i]}
                  x={x}
                  y={178}
                  width={100}
                  height={92}
                  radius={9}
                  fill={st.fill}
                  stroke={st.stroke}
                  lineWidth={1.7}
                  opacity={0}
                >
                  <Txt
                    y={-12}
                    text={s.name}
                    fontFamily={THEME.fonts.mono}
                    fontSize={17}
                    fontWeight={700}
                    fill={st.text}
                  />
                  <Txt
                    y={16}
                    text={`cópia #${myCopy}`}
                    fontFamily={THEME.fonts.mono}
                    fontSize={12.5}
                    fill={THEME.muted}
                  />
                </Rect>
              )}
            </Layout>
          );
        })}

        {/* Centered label pill covering crossing lines */}
        <Rect x={-236} y={88} width={540} height={26} radius={4} fill={THEME.surface} zIndex={2}>
          <Txt
            text="Alocação: 7 cópias separadas para apenas 3 tipos de chão"
            fontFamily={THEME.fonts.mono}
            fontSize={13.5}
            fill={THEME.muted}
          />
        </Rect>
      </Layout>

      {/* SCENE 3: AFTER */}
      <Layout ref={s3Ref} layout={false} opacity={0}>
        <Rect
          layout
          alignItems="center"
          justifyContent="center"
          x={-418}
          y={-258}
          width={244}
          height={32}
          radius={16}
          fill={THEME.accentSoft}
          stroke={THEME.accentBorder}
          lineWidth={1}
        >
          <Txt
            text="DEPOIS · TILEPALETTE U32"
            fontFamily={THEME.fonts.mono}
            fontSize={12.5}
            fontWeight={700}
            fill={THEME.accent}
            letterSpacing={0.9}
          />
        </Rect>
        <Txt
          ref={aStatRef}
          x={540}
          y={-258}
          offset={[1, 0]}
          text="0 cópias + 0B"
          fontFamily={THEME.fonts.mono}
          fontSize={17}
          fontWeight={700}
          fill={THEME.accent}
        />
        <Txt
          x={-540}
          y={-212}
          offset={[-1, 0]}
          text="Cada slot guarda só um ID u32 apontando para a paleta"
          fontFamily={THEME.fonts.serif}
          fontSize={38}
          fontWeight={600}
          fill={THEME.text}
          letterSpacing={-0.6}
        />
        <Txt
          x={-540}
          y={-172}
          offset={[-1, 0]}
          text="WorldSector = Box<[u32; 1024]>  ·  4 KB por setor"
          fontFamily={THEME.fonts.mono}
          fontSize={15}
          fill={THEME.muted}
        />

        {/* RAM bar */}
        <Txt
          x={-540}
          y={-124}
          offset={[-1, 0]}
          text="RAM"
          fontFamily={THEME.fonts.mono}
          fontSize={14}
          fontWeight={700}
          fill={THEME.accent}
        />
        <Rect
          x={-50}
          y={-124}
          width={860}
          height={20}
          radius={5}
          fill={THEME.surface}
          stroke={THEME.border}
          lineWidth={1}
        >
          <Rect
            ref={aBarRef}
            x={-427}
            offset={[-1, 0]}
            width={0}
            height={14}
            radius={3}
            fill={THEME.accent}
          />
        </Rect>
        <Txt
          ref={aMbRef}
          x={540}
          y={-124}
          offset={[1, 0]}
          text="~0 MB"
          fontFamily={THEME.fonts.mono}
          fontSize={17}
          fontWeight={700}
          fill={THEME.accent}
        />

        {/* Stage card */}
        <Rect
          x={0}
          y={82}
          width={1080}
          height={342}
          radius={12}
          fill={THEME.surface}
          stroke={THEME.border}
          lineWidth={1}
        />
        <Txt
          x={-506}
          y={-64}
          offset={[-1, 0]}
          text="Setor 32×32 (IDs de 4 bytes contíguos)"
          fontFamily={THEME.fonts.mono}
          fontSize={13.5}
          fill={THEME.muted}
        />

        {/* Placeholders + converging splines + slots */}
        {SEQ.map((s, i) => {
          const x = slotX(i);
          const st = STYLE_MAP[s.kind];
          const tx = s.id === 0 ? x : palX[s.id];
          const pathData =
            s.id === 0
              ? `M ${x} 16 L ${x} 56`
              : `M ${x} 16 C ${x} 74, ${tx} 56, ${tx} 120`;
          return (
            <Layout layout={false}>
              <Rect
                x={x}
                y={-10}
                width={96}
                height={52}
                radius={8}
                fill={THEME.bg}
                stroke={THEME.border}
                lineWidth={1.4}
                lineDash={[5, 4]}
              />
              <Path
                ref={aEdgeRefs[i]}
                data={pathData}
                stroke={st.stroke}
                lineWidth={s.id === 0 ? 1.8 : 2.3}
                lineDash={s.id === 0 ? [4, 4] : undefined}
                end={0}
                opacity={0}
              />
              <Rect
                ref={aSlotRefs[i]}
                x={x}
                y={-22}
                width={96}
                height={52}
                radius={8}
                fill={st.fill}
                stroke={st.stroke}
                lineWidth={1.7}
                lineDash={s.id === 0 ? [5, 4] : undefined}
                opacity={0}
              >
                <Txt
                  text={String(s.id)}
                  fontFamily={THEME.fonts.mono}
                  fontSize={21}
                  fontWeight={700}
                  fill={st.text}
                />
              </Rect>
            </Layout>
          );
        })}

        {/* Centered palette label pill above splines */}
        <Rect x={-270} y={88} width={472} height={26} radius={4} fill={THEME.surface} zIndex={2}>
          <Txt
            text="palette: Vec<Tile> (1 cópia imutável por variante)"
            fontFamily={THEME.fonts.mono}
            fontSize={13.5}
            fill={THEME.muted}
          />
        </Rect>

        {/* Palette boxes */}
        {(
          [
            { id: 1, name: 'grama', kind: 'a' as TileKind },
            { id: 2, name: 'pedra', kind: 'b' as TileKind },
            { id: 3, name: 'parede', kind: 'c' as TileKind },
          ] as const
        ).map((p) => {
          const st = STYLE_MAP[p.kind];
          return (
            <Layout layout={false}>
              <Rect
                x={palX[p.id]}
                y={166}
                width={280}
                height={92}
                radius={10}
                fill={THEME.bg}
                stroke={THEME.border}
                lineWidth={1.4}
                lineDash={[5, 4]}
              />
              <Rect
                ref={aPalRefs[p.id]}
                x={palX[p.id]}
                y={166}
                width={280}
                height={92}
                radius={10}
                fill={st.fill}
                stroke={st.stroke}
                lineWidth={1.7}
                opacity={0}
              >
                <Txt
                  y={-13}
                  text={`[${p.id}] Tile: ${p.name}`}
                  fontFamily={THEME.fonts.mono}
                  fontSize={19}
                  fontWeight={700}
                  fill={st.text}
                />
                <Txt
                  ref={aPalCountRefs[p.id]}
                  y={16}
                  text="0 slots apontando"
                  fontFamily={THEME.fonts.mono}
                  fontSize={14}
                  fill={THEME.muted}
                />
              </Rect>
            </Layout>
          );
        })}
      </Layout>

      {/* SCENE 4: OUTRO */}
      <Layout ref={s4Ref} layout={false} opacity={0}>
        <Txt
          x={-540}
          y={-166}
          offset={[-1, 0]}
          text="RESULTADO NO MAPA INTEIRO"
          fontFamily={THEME.fonts.mono}
          fontSize={14}
          fontWeight={600}
          fill={THEME.accent}
          letterSpacing={1.4}
        />
        <Txt
          x={-540}
          y={-114}
          offset={[-1, 0]}
          text="Mesma geometria, fração da memória."
          fontFamily={THEME.fonts.serif}
          fontSize={50}
          fontWeight={600}
          fill={THEME.text}
          letterSpacing={-1.1}
        />
        <Rect
          x={0}
          y={18}
          width={1080}
          height={176}
          radius={12}
          fill={THEME.surface}
          stroke={THEME.border}
          lineWidth={1}
        />
        {/* Row 1: Antes */}
        <Txt
          x={-498}
          y={-14}
          offset={[-1, 0]}
          text="Antes"
          fontFamily={THEME.fonts.mono}
          fontSize={19}
          fontWeight={700}
          fill={THEME.muted}
        />
        <Rect
          x={-55}
          y={-14}
          width={660}
          height={40}
          radius={6}
          fill={THEME.bg}
          stroke={THEME.border}
          lineWidth={1}
        >
          <Rect
            ref={oBeforeRef}
            x={-326}
            offset={[-1, 0]}
            width={0}
            height={32}
            radius={4}
            fill={THEME.barMuted}
          />
        </Rect>
        <Txt
          x={498}
          y={-14}
          offset={[1, 0]}
          text="~1,5–2,5 GB"
          fontFamily={THEME.fonts.mono}
          fontSize={22}
          fontWeight={700}
          fill={THEME.muted}
        />
        {/* Row 2: Depois */}
        <Txt
          x={-498}
          y={50}
          offset={[-1, 0]}
          text="Depois"
          fontFamily={THEME.fonts.mono}
          fontSize={19}
          fontWeight={700}
          fill={THEME.accent}
        />
        <Rect
          x={-55}
          y={50}
          width={660}
          height={40}
          radius={6}
          fill={THEME.bg}
          stroke={THEME.border}
          lineWidth={1}
        >
          <Rect
            ref={oAfterRef}
            x={-326}
            offset={[-1, 0]}
            width={0}
            height={32}
            radius={4}
            fill={THEME.accent}
          />
        </Rect>
        <Txt
          x={498}
          y={50}
          offset={[1, 0]}
          text="~100–150 MB"
          fontFamily={THEME.fonts.mono}
          fontSize={22}
          fontWeight={700}
          fill={THEME.accent}
        />
        {/* Pill centered via flex layout */}
        <Rect
          layout
          alignItems="center"
          justifyContent="center"
          x={-442}
          y={154}
          width={196}
          height={40}
          radius={20}
          fill={THEME.accentSoft}
          stroke={THEME.accentBorder}
          lineWidth={1}
        >
          <Txt
            text="~15× menos RAM"
            fontFamily={THEME.fonts.mono}
            fontSize={15.5}
            fontWeight={700}
            fill={THEME.accent}
          />
        </Rect>
        <Txt
          x={-324}
          y={154}
          offset={[-1, 0]}
          text="e o mapa base virou somente leitura"
          fontFamily={THEME.fonts.mono}
          fontSize={16}
          fill={THEME.muted}
        />
      </Layout>
    </>,
  );

  // Precompute deterministic per-step counters so scrubbing in Revideo Studio stays exact
  const bCopiesAt: number[] = [];
  let runningBCopies = 0;
  for (const s of SEQ) {
    if (s.id !== 0) runningBCopies += 1;
    bCopiesAt.push(runningBCopies);
  }

  const aStateAt: Array<{ unique: number; hits: number; bytes: number }> = [];
  let runningUnique = 0;
  const runningHits: Record<number, number> = { 1: 0, 2: 0, 3: 0 };
  for (let i = 0; i < SEQ.length; i += 1) {
    const s = SEQ[i];
    if (s.id !== 0) {
      if (s.isNew) runningUnique += 1;
      runningHits[s.id] += 1;
    }
    aStateAt.push({
      unique: runningUnique,
      hits: s.id === 0 ? 0 : runningHits[s.id],
      bytes: (i + 1) * 4,
    });
  }

  yield* all(
    railRef().width(1280, 13.8),
    chain(
      // Scene 1: Intro
      all(s1Ref().opacity(1, 0.4, easeOutCubic), s1Ref().y(0, 0.5, easeOutCubic)),
      waitFor(1.1),
      s1Ref().opacity(0, 0.35, easeInOutCubic),

      // Scene 2: Before
      s2Ref().opacity(1, 0.35, easeOutCubic),
      all(
        bBarRef().width(854, 3.0, easeOutCubic),
        tween(3.0, (v) => {
          const val = easeOutCubic(v) * 2.1;
          bGbRef().text(`~${val.toFixed(1).replace('.', ',')} GB`);
        }),
        chain(
          ...SEQ.map((s, i) => {
            const count = bCopiesAt[i];
            return all(
              bSlotRefs[i]().opacity(1, 0.24, easeOutCubic),
              bSlotRefs[i]().y(-10, 0.28, easeOutCubic),
              bEdgeRefs[i]().opacity(0.9, 0.2),
              bEdgeRefs[i]().end(1, 0.28, easeOutCubic),
              s.id !== 0
                ? all(
                    bCopyRefs[i]().opacity(1, 0.24, easeOutCubic),
                    bCopyRefs[i]().y(166, 0.28, easeOutCubic),
                    bStatRef().text(`${count} ${count === 1 ? 'cópia' : 'cópias'}`, 0),
                  )
                : waitFor(0),
            );
          }),
        ),
      ),
      waitFor(0.85),
      s2Ref().opacity(0, 0.35, easeInOutCubic),

      // Scene 3: After
      s3Ref().opacity(1, 0.35, easeOutCubic),
      all(
        aBarRef().width(57, 3.2, easeOutCubic),
        tween(3.2, (v) => {
          aMbRef().text(`~${Math.round(easeOutCubic(v) * 128)} MB`);
        }),
        chain(
          ...SEQ.map((s, i) => {
            const st = aStateAt[i];
            const anims: ThreadGenerator[] = [
              aSlotRefs[i]().opacity(1, 0.24, easeOutCubic),
              aSlotRefs[i]().y(-10, 0.28, easeOutCubic),
              aEdgeRefs[i]().opacity(0.95, 0.2),
              aEdgeRefs[i]().end(1, 0.34, easeOutCubic),
              aStatRef().text(
                `${st.unique} ${st.unique === 1 ? 'cópia' : 'cópias'} + ${st.bytes}B`,
                0,
              ),
            ];
            if (s.id !== 0) {
              if (s.isNew) {
                anims.push(aPalRefs[s.id]().opacity(1, 0.28, easeOutCubic));
              } else {
                anims.push(
                  chain(
                    aPalRefs[s.id]().scale(1.045, 0.14, easeOutCubic),
                    aPalRefs[s.id]().scale(1, 0.16, easeInOutCubic),
                  ),
                );
              }
              anims.push(
                aPalCountRefs[s.id]().text(
                  `${st.hits} ${st.hits === 1 ? 'slot apontando' : 'slots apontando'}`,
                  0,
                ),
              );
            }
            return all(...anims);
          }),
        ),
      ),
      waitFor(0.95),
      s3Ref().opacity(0, 0.35, easeInOutCubic),

      // Scene 4: Outro
      s4Ref().opacity(1, 0.4, easeOutCubic),
      all(oBeforeRef().width(652, 0.85, easeOutCubic), oAfterRef().width(44, 0.85, easeOutCubic)),
      waitFor(1.9),
    ),
  );
});

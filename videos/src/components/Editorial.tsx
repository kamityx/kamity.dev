import { Layout, Line, Rect, Txt } from '@revideo/2d';
import { THEME } from '../theme';

/**
 * Adds subtle horizontal notebook rules + `kamity.dev` watermark matching the blog aesthetic.
 */
export function EditorialChrome() {
  const lines = [];
  for (let y = -324; y <= 324; y += 36) {
    lines.push(
      <Line
        points={[
          [-640, y],
          [640, y],
        ]}
        stroke="rgba(27, 27, 27, 0.032)"
        lineWidth={1}
      />,
    );
  }

  return (
    <Layout layout={false}>
      {lines}
      <Layout layout direction="row" x={552} y={322} gap={0}>
        <Txt
          text="kamity"
          fontFamily={THEME.fonts.mono}
          fontSize={16}
          fontWeight={500}
          fill={THEME.muted}
          letterSpacing={-0.4}
        />
        <Txt
          text=".dev"
          fontFamily={THEME.fonts.mono}
          fontSize={16}
          fontWeight={600}
          fill={THEME.accent}
          letterSpacing={-0.4}
        />
      </Layout>
    </Layout>
  );
}

/**
 * Top progress rail rendered as a crisp hairline bar at the very top of the frame.
 */
export function ProgressRail(props: { barRef: any }) {
  return (
    <Rect x={0} y={-358} width={1280} height={4} fill={THEME.surface} layout={false}>
      <Rect
        ref={props.barRef}
        x={-640}
        offset={[-1, 0]}
        width={0}
        height={4}
        fill={THEME.accent}
      />
    </Rect>
  );
}

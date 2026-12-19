import { useId, useState, type ReactNode } from 'react';
import { ScrollView, StyleSheet, View, type LayoutChangeEvent } from 'react-native';
import Svg, { Circle, ClipPath, Defs, G, Line, Path, Polygon, Rect, Text as SvgText } from 'react-native-svg';

import { Text } from '@/components/Text';
import { plainText } from '@/lib/rich';
import { describeVisual, type Bars, type Diagram, type Grid, type Plot, type Table, type Visual } from '@/lib/visuals';
import { fonts, radii, spacing, useTheme } from '@/theme';

import { RichText } from './RichText';

// Categorical series colors, validated for color-vision deficiency on the
// card surfaces (white, and #1B1538 in dark mode). Low-contrast slots are
// always paired with a legend and a distinct dash pattern.
const SERIES = {
  light: ['#257de0', '#f47230', '#00b894', '#f2a600'],
  dark: ['#338ced', '#e76624', '#00a888', '#d28e05'],
};
const DASHES = [undefined, '7 4', '2 3', '10 3 2 3'];

function useSeries() {
  const { scheme } = useTheme();
  return SERIES[scheme === 'dark' ? 'dark' : 'light'];
}

/** Measures the width a visual can use, so it draws crisply at any size. */
function useWidth(): [number, (e: LayoutChangeEvent) => void] {
  const [width, setWidth] = useState(0);
  return [width, (e) => setWidth(Math.round(e.nativeEvent.layout.width))];
}

function Frame({ title, label, children }: { title: string | null; label: string; children: ReactNode }) {
  const { colors } = useTheme();
  return (
    <View
      style={[styles.frame, { borderColor: colors.border, backgroundColor: colors.surface }]}
      accessible
      accessibilityRole="image"
      accessibilityLabel={label}>
      {title ? (
        <Text variant="smallStrong" importantForAccessibility="no">
          {title}
        </Text>
      ) : null}
      {children}
    </View>
  );
}

// ---------------------------------------------------------------------------
// Axis helpers

function niceStep(span: number, count: number): number {
  const raw = span / Math.max(1, count);
  const mag = 10 ** Math.floor(Math.log10(raw));
  const norm = raw / mag;
  return (norm < 1.5 ? 1 : norm < 3 ? 2 : norm < 7 ? 5 : 10) * mag;
}

function ticks(lo: number, hi: number, count: number): number[] {
  const step = niceStep(hi - lo, count);
  const out: number[] = [];
  for (let v = Math.ceil(lo / step) * step; v <= hi + step * 1e-9; v += step) out.push(Math.abs(v) < step * 1e-9 ? 0 : v);
  return out;
}

const tickText = (v: number) => {
  if (v !== 0 && (Math.abs(v) >= 1e5 || Math.abs(v) < 1e-3)) return v.toExponential(0);
  return String(Number(v.toPrecision(4)));
};

// A generous estimate for Plus Jakarta Sans (semibold), so labels never clip.
const textWidth = (s: string, size: number) => s.length * size * 0.62;

// ---------------------------------------------------------------------------
// plot

function PlotChart({ plot }: { plot: Plot }) {
  const { colors } = useTheme();
  const series = useSeries();
  const [width, onLayout] = useWidth();
  const clip = `clip${useId().replace(/[^a-zA-Z0-9]/g, '')}`;
  const H = 200;
  const yTicks = ticks(plot.y[0], plot.y[1], 5);
  const xTicks = ticks(plot.x[0], plot.x[1], Math.max(3, Math.min(6, Math.floor(width / 70))));
  const left = 8 + Math.max(...yTicks.map((t) => textWidth(tickText(t), 11)));
  const top = 8;
  const bottom = 22 + (plot.xlabel ? 16 : 0);
  const right = 12;
  const pw = Math.max(10, width - left - right);
  const ph = H - top - bottom;
  const sx = (x: number) => left + ((x - plot.x[0]) / (plot.x[1] - plot.x[0])) * pw;
  const sy = (y: number) => top + (1 - (y - plot.y[0]) / (plot.y[1] - plot.y[0])) * ph;
  const span = plot.y[1] - plot.y[0];
  const usable = (y: number) => Number.isFinite(y) && y > plot.y[0] - 20 * span && y < plot.y[1] + 20 * span;

  const pathOf = (pts: [number, number][]) => {
    let d = '';
    let pen = false;
    for (const [x, y] of pts) {
      if (!usable(y)) {
        pen = false;
        continue;
      }
      d += `${pen ? 'L' : 'M'}${sx(x).toFixed(1)},${sy(y).toFixed(1)}`;
      pen = true;
    }
    return d;
  };
  const named = plot.series.length > 1;

  return (
    <View onLayout={onLayout}>
      {named ? (
        <View style={styles.legend} importantForAccessibility="no-hide-descendants">
          {plot.series.map((s, i) => (
            <View key={i} style={styles.legendItem}>
              <Svg width={22} height={10}>
                {s.kind === 'points' ? (
                  <Circle cx={11} cy={5} r={4} fill={series[i]} />
                ) : (
                  <Line x1={1} x2={21} y1={5} y2={5} stroke={series[i]} strokeWidth={2.5} strokeDasharray={DASHES[i]} />
                )}
              </Svg>
              <Text variant="caption" style={{ color: colors.text }}>
                {s.label}
              </Text>
            </View>
          ))}
        </View>
      ) : null}
      {plot.ylabel ? (
        <Text variant="caption" style={{ color: colors.textMuted }} importantForAccessibility="no">
          {plot.ylabel}
        </Text>
      ) : null}
      {width > 0 ? (
        <Svg width={width} height={H}>
          <Defs>
            <ClipPath id={clip}>
              <Rect x={left} y={top} width={pw} height={ph} />
            </ClipPath>
          </Defs>
          {yTicks.map((t) => (
            <G key={`y${t}`}>
              <Line x1={left} x2={left + pw} y1={sy(t)} y2={sy(t)} stroke={t === 0 ? colors.borderStrong : colors.border} strokeWidth={t === 0 ? 1.5 : 1} />
              <SvgText x={left - 6} y={sy(t) + 4} fontSize={11} fontFamily={fonts.medium} fill={colors.textMuted} textAnchor="end">
                {tickText(t)}
              </SvgText>
            </G>
          ))}
          {xTicks.map((t) => (
            <G key={`x${t}`}>
              {t === 0 ? <Line x1={sx(0)} x2={sx(0)} y1={top} y2={top + ph} stroke={colors.borderStrong} strokeWidth={1.5} /> : null}
              <Line x1={sx(t)} x2={sx(t)} y1={top + ph} y2={top + ph + 4} stroke={colors.borderStrong} />
              <SvgText x={sx(t)} y={top + ph + 16} fontSize={11} fontFamily={fonts.medium} fill={colors.textMuted} textAnchor="middle">
                {tickText(t)}
              </SvgText>
            </G>
          ))}
          {plot.xlabel ? (
            <SvgText x={left + pw / 2} y={H - 3} fontSize={11.5} fontFamily={fonts.semibold} fill={colors.textMuted} textAnchor="middle">
              {plot.xlabel}
            </SvgText>
          ) : null}
          <G clipPath={`url(#${clip})`}>
            {plot.guides.map((g, i) =>
              g.kind === 'vline' ? (
                <Line key={`g${i}`} x1={sx(g.at)} x2={sx(g.at)} y1={top} y2={top + ph} stroke={colors.textMuted} strokeWidth={1.5} strokeDasharray="4 4" />
              ) : (
                <Line key={`g${i}`} x1={left} x2={left + pw} y1={sy(g.at)} y2={sy(g.at)} stroke={colors.textMuted} strokeWidth={1.5} strokeDasharray="4 4" />
              ),
            )}
            {plot.series.map((s, i) =>
              s.kind === 'points' ? (
                <G key={`s${i}`}>
                  {s.data.map(([x, y], j) => (
                    <Circle key={j} cx={sx(x)} cy={sy(y)} r={4.5} fill={series[i]} stroke={colors.surface} strokeWidth={2} />
                  ))}
                </G>
              ) : (
                <Path
                  key={`s${i}`}
                  d={pathOf(s.kind === 'f' ? s.samples : s.data)}
                  stroke={series[i]}
                  strokeWidth={2.5}
                  strokeDasharray={DASHES[i]}
                  strokeLinejoin="round"
                  strokeLinecap="round"
                  fill="none"
                />
              ),
            )}
            {plot.marks.map((m, i) => (
              <Circle key={`m${i}`} cx={sx(m.x)} cy={sy(m.y)} r={5} fill={colors.text} stroke={colors.surface} strokeWidth={2} />
            ))}
          </G>
          {plot.guides.map((g, i) =>
            g.label ? (
              g.kind === 'vline' ? (
                <SvgText
                  key={`gl${i}`}
                  x={sx(g.at) + (sx(g.at) > left + pw * 0.7 ? -4 : 4)}
                  y={top + 12}
                  fontSize={11}
                  fontFamily={fonts.semibold}
                  fill={colors.textMuted}
                  textAnchor={sx(g.at) > left + pw * 0.7 ? 'end' : 'start'}>
                  {g.label}
                </SvgText>
              ) : (
                <SvgText key={`gl${i}`} x={left + pw - 4} y={sy(g.at) - 5} fontSize={11} fontFamily={fonts.semibold} fill={colors.textMuted} textAnchor="end">
                  {g.label}
                </SvgText>
              )
            ) : null,
          )}
          {plot.marks.map((m, i) => {
            if (!m.label) return null;
            const flip = sx(m.x) > left + pw * 0.65;
            const below = sy(m.y) < top + 18;
            return (
              <SvgText
                key={`ml${i}`}
                x={sx(m.x) + (flip ? -9 : 9)}
                y={sy(m.y) + (below ? 16 : -8)}
                fontSize={11.5}
                fontFamily={fonts.bold}
                fill={colors.text}
                textAnchor={flip ? 'end' : 'start'}>
                {m.label}
              </SvgText>
            );
          })}
        </Svg>
      ) : (
        <View style={{ height: H }} />
      )}
    </View>
  );
}

// ---------------------------------------------------------------------------
// bars

function BarChart({ bars }: { bars: Bars }) {
  const { colors } = useTheme();
  const series = useSeries();
  const [width, onLayout] = useWidth();
  const ROW = 26;
  const BAR = 16;
  const labelW = Math.min(width * 0.45, 14 + Math.max(...bars.bars.map((b) => textWidth(b.label, 12))));
  const valueText = (v: number) => `${String(Number(v.toPrecision(4)))}${bars.unit}`;
  const valueW = 6 + Math.max(...bars.bars.map((b) => textWidth(valueText(b.value), 11.5)));
  const lo = Math.min(0, ...bars.bars.map((b) => b.value));
  const hi = Math.max(0, ...bars.bars.map((b) => b.value));
  const plotW = Math.max(10, width - labelW - valueW - (lo < 0 ? valueW : 0));
  const x0 = labelW + (lo < 0 ? valueW : 0);
  const sx = (v: number) => x0 + ((v - lo) / (hi - lo || 1)) * plotW;
  const H = bars.bars.length * ROW;

  return (
    <View onLayout={onLayout}>
      {width > 0 ? (
        <Svg width={width} height={H}>
          {bars.bars.map((b, i) => {
            const y = i * ROW + (ROW - BAR) / 2;
            const a = sx(Math.min(0, b.value));
            const w = Math.max(2, Math.abs(sx(b.value) - sx(0)));
            const end = b.value < 0 ? a - 4 : a + w + 4;
            return (
              <G key={i}>
                <SvgText x={labelW - 8} y={y + BAR / 2 + 4} fontSize={12} fontFamily={fonts.semibold} fill={colors.text} textAnchor="end">
                  {b.label}
                </SvgText>
                <Rect x={a} y={y} width={w} height={BAR} rx={4} fill={b.highlight ? series[1] : series[0]} />
                <SvgText x={end} y={y + BAR / 2 + 4} fontSize={11.5} fontFamily={fonts.bold} fill={colors.text} textAnchor={b.value < 0 ? 'end' : 'start'}>
                  {valueText(b.value)}
                </SvgText>
              </G>
            );
          })}
          <Line x1={sx(0)} x2={sx(0)} y1={0} y2={H} stroke={colors.borderStrong} strokeWidth={1.5} />
        </Svg>
      ) : (
        <View style={{ height: H }} />
      )}
    </View>
  );
}

// ---------------------------------------------------------------------------
// grid

function hexToRgb(hex: string): [number, number, number] {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
function mix(a: string, b: string, t: number): string {
  const [ar, ag, ab] = hexToRgb(a);
  const [br, bg, bb] = hexToRgb(b);
  const c = (x: number, y: number) => Math.round(x + (y - x) * t).toString(16).padStart(2, '0');
  return `#${c(ar, br)}${c(ag, bg)}${c(ab, bb)}`;
}
function luminance(hex: string): number {
  const [r, g, b] = hexToRgb(hex).map((v) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

// Sequential: one hue, near-surface to strong. Diverging: blue ↔ gray ↔ red.
const RAMPS = {
  light: { low: '#eef5fe', high: '#0e3d7e', neg: '#1757ac', mid: '#efefef', pos: '#c93a3b' },
  dark: { low: '#262056', high: '#84b9f3', neg: '#338ced', mid: '#383838', pos: '#eb6263' },
};

function GridChart({ grid }: { grid: Grid }) {
  const { colors, scheme } = useTheme();
  const series = useSeries();
  const ramp = RAMPS[scheme === 'dark' ? 'dark' : 'light'];
  const [width, onLayout] = useWidth();
  const nRows = grid.cells.length;
  const nCols = grid.cells[0].length;
  const rowW = grid.rows ? 8 + Math.max(...grid.rows.map((r) => textWidth(r, 11.5))) : 0;
  const colH = grid.cols ? 18 : 0;
  const cell = Math.max(18, Math.min(46, Math.floor((width - rowW) / nCols)));
  const GAP = 2;
  const all = grid.cells.flat();
  const lo = Math.min(...all);
  const hi = Math.max(...all);
  const diverging = lo < 0 && hi > 0;
  const fillOf = (v: number) => {
    if (diverging) {
      const m = Math.max(-lo, hi);
      return v < 0 ? mix(ramp.mid, ramp.neg, -v / m) : mix(ramp.mid, ramp.pos, v / m);
    }
    return mix(ramp.low, ramp.high, hi === lo ? 0.5 : (v - lo) / (hi - lo));
  };
  const gridW = rowW + nCols * cell;
  const offset = Math.max(0, (width - gridW) / 2);
  const H = colH + nRows * cell;
  const font = cell < 34 ? 10 : 11.5;

  return (
    <View onLayout={onLayout}>
      {width > 0 ? (
        <Svg width={width} height={H + 2}>
          <G x={offset}>
            {grid.cols?.map((c, j) => (
              <SvgText key={`c${j}`} x={rowW + j * cell + cell / 2} y={12} fontSize={11.5} fontFamily={fonts.semibold} fill={colors.textMuted} textAnchor="middle">
                {c}
              </SvgText>
            ))}
            {grid.rows?.map((r, i) => (
              <SvgText key={`r${i}`} x={rowW - 6} y={colH + i * cell + cell / 2 + 4} fontSize={11.5} fontFamily={fonts.semibold} fill={colors.textMuted} textAnchor="end">
                {r}
              </SvgText>
            ))}
            {grid.cells.map((row, i) =>
              row.map((v, j) => {
                const fill = fillOf(v);
                return (
                  <G key={`${i}-${j}`}>
                    <Rect x={rowW + j * cell + GAP / 2} y={colH + i * cell + GAP / 2} width={cell - GAP} height={cell - GAP} rx={4} fill={fill} />
                    {grid.values ? (
                      <SvgText
                        x={rowW + j * cell + cell / 2}
                        y={colH + i * cell + cell / 2 + font / 3}
                        fontSize={font}
                        fontFamily={fonts.bold}
                        fill={luminance(fill) > 0.32 ? '#150F2E' : '#FFFFFF'}
                        textAnchor="middle">
                        {grid.text[i][j].replace('-', '−')}
                      </SvgText>
                    ) : null}
                  </G>
                );
              }),
            )}
            {grid.highlight.map(([i, j]) => (
              <Rect
                key={`h${i}-${j}`}
                x={rowW + j * cell + 1}
                y={colH + i * cell + 1}
                width={cell - 2}
                height={cell - 2}
                rx={5}
                fill="none"
                stroke={series[1]}
                strokeWidth={3}
              />
            ))}
          </G>
        </Svg>
      ) : (
        <View style={{ height: H }} />
      )}
    </View>
  );
}

// ---------------------------------------------------------------------------
// diagram

const FONT = 12.5;
const LINE = 16;
const PAD_X = 10;
const PAD_Y = 7;

function wrap(label: string, maxWidth: number): string[] {
  const words = label.split(/\s+/);
  const lines: string[] = [];
  let line = '';
  for (const word of words) {
    const next = line ? `${line} ${word}` : word;
    if (line && textWidth(next, FONT) > maxWidth - 2 * PAD_X) {
      lines.push(line);
      line = word;
    } else line = next;
  }
  if (line) lines.push(line);
  return lines;
}

type Box = { x: number; y: number; w: number; h: number; lines: string[] };

function arrowHead(x: number, y: number, angle: number, color: string, key: string) {
  const s = 7;
  const a1 = angle + Math.PI * 0.85;
  const a2 = angle - Math.PI * 0.85;
  return (
    <Polygon
      key={key}
      points={`${x},${y} ${x + s * Math.cos(a1)},${y + s * Math.sin(a1)} ${x + s * Math.cos(a2)},${y + s * Math.sin(a2)}`}
      fill={color}
    />
  );
}

function FlowDiagram({ diagram, width }: { diagram: Extract<Diagram, { kind: 'flow' }>; width: number }) {
  const { colors } = useTheme();
  const ranks = Math.max(...diagram.nodes.map((n) => n.rank)) + 1;
  const perRank = Array.from({ length: ranks }, (_, r) => diagram.nodes.filter((n) => n.rank === r).sort((a, b) => a.order - b.order));
  const rankOf = new Map(diagram.nodes.map((n) => [n.id, n.rank]));
  const skips = diagram.edges.filter((e) => e.from !== e.to && rankOf.get(e.to)! - rankOf.get(e.from)! > 1);
  const loops = diagram.edges.filter((e) => e.from === e.to);
  const side = skips.length || loops.length ? 46 : 0;
  const GAP_MAIN = diagram.edges.some((e) => e.label && e.from !== e.to) ? 40 : 30;
  const GAP_CROSS = 14;

  // A sideways diagram that doesn't fit the card is drawn top to bottom
  // instead of being shrunk until its labels are unreadable.
  const layout = (vertical: boolean) => {
    const boxes = new Map<string, Box>();
    let natW = 0;
    let natH = 0;
    if (vertical) {
      const avail = width - side;
      let y = 2;
      for (const row of perRank) {
        const maxW = Math.min(200, (avail - GAP_CROSS * (row.length - 1)) / row.length);
        const sized = row.map((n) => {
          const lines = wrap(n.label, maxW);
          const w = Math.min(maxW, Math.max(...lines.map((l) => textWidth(l, FONT))) + 2 * PAD_X);
          return { n, lines, w, h: lines.length * LINE + 2 * PAD_Y };
        });
        const total = sized.reduce((s, b) => s + b.w, 0) + GAP_CROSS * (row.length - 1);
        const rowH = Math.max(...sized.map((b) => b.h));
        let x = (avail - total) / 2;
        for (const b of sized) {
          boxes.set(b.n.id, { x, y: y + (rowH - b.h) / 2, w: b.w, h: b.h, lines: b.lines });
          x += b.w + GAP_CROSS;
        }
        y += rowH + GAP_MAIN;
      }
      natW = width;
      natH = y - GAP_MAIN + 2;
    } else {
      const maxW = Math.max(70, Math.min(130, (width - GAP_MAIN * (ranks - 1)) / ranks));
      const top = side;
      let x = 2;
      const cols = perRank.map((col) =>
        col.map((n) => {
          const lines = wrap(n.label, maxW);
          const w = Math.min(maxW, Math.max(...lines.map((l) => textWidth(l, FONT))) + 2 * PAD_X);
          return { n, lines, w, h: lines.length * LINE + 2 * PAD_Y };
        }),
      );
      const colHeights = cols.map((c) => c.reduce((s, b) => s + b.h, 0) + GAP_CROSS * (c.length - 1));
      const tallest = Math.max(...colHeights);
      cols.forEach((col, r) => {
        const colW = Math.max(...col.map((b) => b.w));
        let y = top + (tallest - colHeights[r]) / 2;
        for (const b of col) {
          boxes.set(b.n.id, { x: x + (colW - b.w) / 2, y, w: b.w, h: b.h, lines: b.lines });
          y += b.h + GAP_CROSS;
        }
        x += colW + GAP_MAIN;
      });
      natW = x - GAP_MAIN + 2;
      natH = top + tallest + 4;
    }
    return { boxes, natW, natH };
  };
  let down = diagram.direction === 'down';
  let laid = layout(down);
  if (!down && laid.natW > width) {
    down = true;
    laid = layout(true);
  }
  const { boxes, natW, natH } = laid;

  const ink = colors.textMuted;
  const parts: ReactNode[] = [];
  const labels: ReactNode[] = [];
  const edgeLabel = (x: number, y: number, text: string, key: string, anchor: 'start' | 'middle' = 'start') => {
    const w = textWidth(text, 11) + 8;
    labels.push(
      <G key={key}>
        <Rect x={anchor === 'middle' ? x - w / 2 : x - 4} y={y - 11} width={w} height={15} rx={4} fill={colors.surface} />
        <SvgText x={x} y={y} fontSize={11} fontFamily={fonts.semibold} fill={colors.textMuted} textAnchor={anchor}>
          {text}
        </SvgText>
      </G>,
    );
  };
  const rightEdge = Math.max(...[...boxes.values()].map((b) => b.x + b.w));
  const topEdge = Math.min(...[...boxes.values()].map((b) => b.y));

  diagram.edges.forEach((e, i) => {
    const a = boxes.get(e.from)!;
    const b = boxes.get(e.to)!;
    const key = `e${i}`;
    if (e.from === e.to) {
      if (down) {
        const x = a.x + a.w;
        const y = a.y + a.h / 2;
        parts.push(<Path key={key} d={`M${x},${y - 7} C${x + 30},${y - 22} ${x + 30},${y + 22} ${x + 2},${y + 8}`} stroke={ink} strokeWidth={1.6} fill="none" />);
        parts.push(arrowHead(x, y + 7, Math.PI * 0.92, ink, `${key}h`));
        if (e.label) edgeLabel(x + 30, y + 4, e.label, `${key}l`);
      } else {
        const x = a.x + a.w / 2;
        const y = a.y;
        parts.push(<Path key={key} d={`M${x - 8},${y} C${x - 22},${y - 32} ${x + 22},${y - 32} ${x + 7},${y - 2}`} stroke={ink} strokeWidth={1.6} fill="none" />);
        parts.push(arrowHead(x + 8, y, Math.PI * 0.42, ink, `${key}h`));
        if (e.label) edgeLabel(x, y - 28, e.label, `${key}l`, 'middle');
      }
      return;
    }
    const skip = rankOf.get(e.to)! - rankOf.get(e.from)! > 1;
    if (skip) {
      if (down) {
        const x1 = a.x + a.w;
        const y1 = a.y + a.h / 2;
        const x2 = b.x + b.w;
        const y2 = b.y + b.h / 2;
        const bulge = rightEdge + 34;
        parts.push(<Path key={key} d={`M${x1},${y1} C${bulge},${y1} ${bulge},${y2} ${x2 + 3},${y2}`} stroke={ink} strokeWidth={1.6} fill="none" strokeDasharray="5 3" />);
        parts.push(arrowHead(x2, y2, Math.PI, ink, `${key}h`));
        if (e.label) edgeLabel(Math.min(bulge - 6, width - textWidth(e.label, 11) - 6), (y1 + y2) / 2 + 4, e.label, `${key}l`);
      } else {
        const x1 = a.x + a.w / 2;
        const x2 = b.x + b.w / 2;
        const y1 = a.y;
        const y2 = b.y;
        const lift = topEdge - 34;
        parts.push(<Path key={key} d={`M${x1},${y1} C${x1},${lift} ${x2},${lift} ${x2},${y2 - 3}`} stroke={ink} strokeWidth={1.6} fill="none" strokeDasharray="5 3" />);
        parts.push(arrowHead(x2, y2, Math.PI / 2, ink, `${key}h`));
        if (e.label) edgeLabel((x1 + x2) / 2, lift + 12, e.label, `${key}l`, 'middle');
      }
      return;
    }
    const [x1, y1, x2, y2] = down ? [a.x + a.w / 2, a.y + a.h, b.x + b.w / 2, b.y] : [a.x + a.w, a.y + a.h / 2, b.x, b.y + b.h / 2];
    const angle = Math.atan2(y2 - y1, x2 - x1);
    parts.push(<Line key={key} x1={x1} y1={y1} x2={x2 - 3 * Math.cos(angle)} y2={y2 - 3 * Math.sin(angle)} stroke={ink} strokeWidth={1.6} />);
    parts.push(arrowHead(x2, y2, angle, ink, `${key}h`));
    if (e.label) {
      if (down) edgeLabel((x1 + x2) / 2 + 8, (y1 + y2) / 2 + 4, e.label, `${key}l`);
      else edgeLabel((x1 + x2) / 2, (y1 + y2) / 2 - 6, e.label, `${key}l`, 'middle');
    }
  });

  const scale = natW > width ? width / natW : 1;
  return (
    <Svg width={width} height={natH * scale} viewBox={`0 0 ${Math.max(natW, width)} ${natH}`}>
      {parts}
      {[...boxes.entries()].map(([id, b]) => (
        <G key={id}>
          <Rect x={b.x} y={b.y} width={b.w} height={b.h} rx={8} fill={colors.primarySoft} stroke={colors.primary} strokeWidth={1.5} />
          {b.lines.map((line, k) => (
            <SvgText key={k} x={b.x + b.w / 2} y={b.y + PAD_Y + LINE * k + 12} fontSize={FONT} fontFamily={fonts.semibold} fill={colors.text} textAnchor="middle">
              {line}
            </SvgText>
          ))}
        </G>
      ))}
      {labels}
    </Svg>
  );
}

function NetworkDiagram({ diagram, width }: { diagram: Extract<Diagram, { kind: 'network' }>; width: number }) {
  const { colors } = useTheme();
  const series = useSeries();
  const R = 9;
  const STEP = 26;
  const maxN = Math.max(...diagram.layers);
  const labelH = diagram.labels ? 20 : 0;
  const H = maxN * STEP + 8 + labelH;
  const n = diagram.layers.length;
  const colX = (i: number) => 30 + (i * (width - 60)) / (n - 1);
  const nodeY = (layer: number, j: number) => 4 + ((maxN - diagram.layers[layer]) * STEP) / 2 + j * STEP + STEP / 2;
  const fill = (i: number) => (i === 0 ? series[0] : i === n - 1 ? series[1] : series[2]);
  return (
    <Svg width={width} height={H}>
      {diagram.layers.slice(0, -1).map((count, i) =>
        Array.from({ length: count }, (_, a) =>
          Array.from({ length: diagram.layers[i + 1] }, (_, b) => (
            <Line key={`${i}-${a}-${b}`} x1={colX(i)} y1={nodeY(i, a)} x2={colX(i + 1)} y2={nodeY(i + 1, b)} stroke={colors.textMuted} strokeOpacity={0.4} strokeWidth={1} />
          )),
        ),
      )}
      {diagram.layers.map((count, i) =>
        Array.from({ length: count }, (_, j) => (
          <Circle key={`n${i}-${j}`} cx={colX(i)} cy={nodeY(i, j)} r={R} fill={fill(i)} stroke={colors.surface} strokeWidth={2} />
        )),
      )}
      {diagram.labels?.map((label, i) => (
        <SvgText
          key={`l${i}`}
          x={colX(i)}
          y={H - 4}
          fontSize={11.5}
          fontFamily={fonts.semibold}
          fill={colors.textMuted}
          textAnchor={i === 0 ? 'start' : i === n - 1 ? 'end' : 'middle'}
          dx={i === 0 ? -R - 4 : i === n - 1 ? R + 4 : 0}>
          {label}
        </SvgText>
      ))}
    </Svg>
  );
}

function DiagramView({ diagram }: { diagram: Diagram }) {
  const [width, onLayout] = useWidth();
  return (
    <View onLayout={onLayout}>
      {width > 0 ? (
        diagram.kind === 'network' ? (
          <NetworkDiagram diagram={diagram} width={width} />
        ) : (
          <FlowDiagram diagram={diagram} width={width} />
        )
      ) : (
        <View style={{ height: 120 }} />
      )}
    </View>
  );
}

// ---------------------------------------------------------------------------

/** One ```plot, ```bars, ```grid or ```diagram block. */
export function VisualBlock({ visual }: { visual: Visual }) {
  const label = describeVisual(visual);
  switch (visual.lang) {
    case 'plot':
      return (
        <Frame title={visual.plot.title} label={label}>
          <PlotChart plot={visual.plot} />
        </Frame>
      );
    case 'bars':
      return (
        <Frame title={visual.bars.title} label={label}>
          <BarChart bars={visual.bars} />
        </Frame>
      );
    case 'grid':
      return (
        <Frame title={visual.grid.title} label={label}>
          <GridChart grid={visual.grid} />
        </Frame>
      );
    case 'diagram':
      return (
        <Frame title={visual.diagram.title} label={label}>
          <DiagramView diagram={visual.diagram} />
        </Frame>
      );
  }
}

/** A Markdown table; cells keep inline markup (math, code, highlights). */
export function TableBlock({ table }: { table: Table }) {
  const { colors } = useTheme();
  const cols = table.header.length;
  // Each column grows with its text and is never narrower than its longest
  // word, so words wrap between, not inside, themselves.
  const sizes = table.header.map((_, j) => {
    const texts = [table.header[j], ...table.rows.map((r) => r[j])].map((c) => plainText(c));
    const longestWord = Math.max(...texts.flatMap((t) => t.split(/\s+/).map((w) => w.length)));
    const longest = Math.max(...texts.map((t) => t.length));
    return { flexGrow: Math.min(28, Math.max(4, longest)), minWidth: Math.min(150, longestWord * 8 + 14) };
  });
  const row = (cells: string[], header: boolean, key: number) => (
    <View
      key={key}
      style={[
        styles.tableRow,
        { borderColor: colors.border },
        header ? { backgroundColor: colors.surfaceSunken } : key % 2 === 0 ? null : { backgroundColor: `${colors.surfaceSunken}80` },
      ]}>
      {cells.map((cell, j) => (
        <View key={j} style={[styles.tableCell, { flexGrow: sizes[j].flexGrow, minWidth: sizes[j].minWidth }, j < cols - 1 ? { borderRightWidth: 1, borderColor: colors.border } : null]}>
          <RichText
            inline
            variant={header ? 'smallStrong' : 'small'}
            style={{ textAlign: table.align[j] }}>
            {cell}
          </RichText>
        </View>
      ))}
    </View>
  );
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator contentContainerStyle={styles.tableScroll}>
      <View style={[styles.table, { borderColor: colors.borderStrong, minWidth: sizes.reduce((sum, c) => sum + c.minWidth, 0) }]}>
        {row(table.header, true, -1)}
        {table.rows.map((r, i) => row(r, false, i))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  frame: { borderWidth: 1, borderRadius: radii.md, padding: spacing.sm, gap: 6 },
  legend: { flexDirection: 'row', flexWrap: 'wrap', columnGap: spacing.md, rowGap: 4 },
  legendItem: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  tableScroll: { flexGrow: 1 },
  table: { flex: 1, borderWidth: 1, borderRadius: radii.md, overflow: 'hidden' },
  tableRow: { flexDirection: 'row', borderTopWidth: StyleSheet.hairlineWidth },
  tableCell: { flexBasis: 0, paddingHorizontal: 6, paddingVertical: 6, justifyContent: 'center' },
});

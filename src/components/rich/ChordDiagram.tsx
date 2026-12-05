import { StyleSheet, View } from 'react-native';
import Svg, { Circle, Line, Rect, Text as SvgText } from 'react-native-svg';

import { Text } from '@/components/Text';
import { describeChord, type Chord } from '@/lib/chords';
import { fonts, spacing, useTheme } from '@/theme';

// Two boxes fit side by side on a 360px-wide phone.
const STRING_GAP = 20;
const FRET_GAP = 24;
const SIDE = 12;
const LABEL = 18; // extra room on the left for a "5fr" label
const MARKS = 18; // the row of x and o above the nut
const DOT = 8;

/** One chord box: strings run top to bottom, low E on the left, as in method books. */
function ChordBox({ chord }: { chord: Chord }) {
  const { colors } = useTheme();
  const left = SIDE + (chord.base > 1 ? LABEL : 0);
  const width = left + STRING_GAP * 5 + SIDE;
  const gridTop = MARKS + 6;
  const height = gridTop + FRET_GAP * chord.rows + 6;
  const x = (string: number) => left + string * STRING_GAP;
  const lineY = (row: number) => gridTop + row * FRET_GAP;
  const dotY = (fret: number) => gridTop + (fret - chord.base + 0.5) * FRET_GAP;
  const inBarre = (string: number, fret: number | null) =>
    chord.barres.some((b) => b.fret === fret && string >= b.from && string <= b.to && chord.strings[string].finger === b.finger);

  return (
    <View style={styles.box} accessible accessibilityRole="image" accessibilityLabel={describeChord(chord)}>
      {chord.name ? (
        <Text variant="bodyStrong" style={[styles.name, { paddingLeft: left - SIDE }]} importantForAccessibility="no">
          {chord.name}
        </Text>
      ) : null}
      <Svg width={width} height={height}>
        {Array.from({ length: chord.rows + 1 }, (_, row) => (
          <Line
            key={`fret-${row}`}
            x1={x(0)}
            x2={x(5)}
            y1={lineY(row)}
            y2={lineY(row)}
            stroke={colors.textMuted}
            strokeWidth={row === 0 && chord.base === 1 ? 5 : 1.2}
            strokeLinecap="square"
          />
        ))}
        {chord.strings.map((_, string) => (
          <Line
            key={`string-${string}`}
            x1={x(string)}
            x2={x(string)}
            y1={lineY(0)}
            y2={lineY(chord.rows)}
            stroke={colors.textMuted}
            strokeWidth={1.8 - string * 0.15}
          />
        ))}
        {chord.base > 1 ? (
          <SvgText
            x={left - 8}
            y={dotY(chord.base) + 4}
            fill={colors.textMuted}
            fontSize={12}
            fontFamily={fonts.bold}
            textAnchor="end">
            {`${chord.base}fr`}
          </SvgText>
        ) : null}
        {chord.strings.map((s, string) =>
          s.fret === null ? (
            <SvgText
              key={`mark-${string}`}
              x={x(string)}
              y={MARKS - 4}
              fill={colors.textMuted}
              fontSize={14}
              fontFamily={fonts.bold}
              textAnchor="middle">
              ×
            </SvgText>
          ) : s.fret === 0 ? (
            <Circle key={`mark-${string}`} cx={x(string)} cy={MARKS - 8} r={5} stroke={colors.textMuted} strokeWidth={1.6} fill="none" />
          ) : null,
        )}
        {chord.barres.map((b) => (
          <Rect
            key={`barre-${b.fret}-${b.finger}`}
            x={x(b.from) - DOT}
            y={dotY(b.fret) - DOT}
            width={x(b.to) - x(b.from) + 2 * DOT}
            height={2 * DOT}
            rx={DOT}
            fill={colors.text}
          />
        ))}
        {chord.barres.map((b) => (
          <SvgText
            key={`barre-label-${b.fret}-${b.finger}`}
            x={x(b.from)}
            y={dotY(b.fret) + 4}
            fill={colors.surface}
            fontSize={11}
            fontFamily={fonts.extrabold}
            textAnchor="middle">
            {b.finger}
          </SvgText>
        ))}
        {chord.strings.map((s, string) =>
          s.fret && s.fret > 0 && !inBarre(string, s.fret) ? (
            <Circle key={`dot-${string}`} cx={x(string)} cy={dotY(s.fret)} r={DOT} fill={colors.text} />
          ) : null,
        )}
        {chord.strings.map((s, string) =>
          s.fret && s.fret > 0 && s.finger && !inBarre(string, s.fret) ? (
            <SvgText
              key={`finger-${string}`}
              x={x(string)}
              y={dotY(s.fret) + 4}
              fill={colors.surface}
              fontSize={11}
              fontFamily={fonts.extrabold}
              textAnchor="middle">
              {s.finger}
            </SvgText>
          ) : null,
        )}
      </Svg>
    </View>
  );
}

/** The chords of one ```chord block, side by side when there are several. */
export function ChordDiagrams({ chords }: { chords: Chord[] }) {
  return (
    <View style={styles.row}>
      {chords.map((chord, i) => (
        <ChordBox key={i} chord={chord} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', columnGap: spacing.md, rowGap: spacing.sm },
  box: { alignItems: 'center' },
  name: { marginBottom: 2 },
});

import { LinearGradient } from 'expo-linear-gradient';
import { StyleSheet, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';

import { AnimatedNumber } from '@/components/AnimatedNumber';
import { Card } from '@/components/Card';
import { ForecastBars } from '@/components/ForecastBars';
import { Heatmap } from '@/components/Heatmap';
import { LoadError } from '@/components/LoadError';
import { SectionHeader } from '@/components/SectionHeader';
import { Skeleton } from '@/components/Skeleton';
import { StatTile } from '@/components/StatTile';
import { Flame } from '@/components/StreakFlame';
import { Text } from '@/components/Text';
import type { ISODate } from '@/lib/dates';
import { gradients, palette, radii, spacing, useTheme } from '@/theme';

import { allCards, type useProgress } from './hooks';

type ProgressSectionProps = {
  query: ReturnType<typeof useProgress>;
  today: ISODate;
  /** The 7-day forecast only shows once there's something to forecast. */
  hasCards: boolean;
};

/** Streak, stats, activity heatmap, forecast and card mix, on Today. */
export function ProgressSection({ query, today, hasCards }: ProgressSectionProps) {
  const { colors } = useTheme();
  const p = query.data;

  if (!p) {
    return (
      <View style={styles.section}>
        <SectionHeader title="Your progress" />
        {query.isError ? (
          <LoadError title="Couldn’t load your progress" onRetry={() => void query.refetch()} retrying={query.isFetching} />
        ) : (
          <>
            <Skeleton height={150} radius={radii.xl} />
            <Skeleton height={110} radius={radii.xl} />
            <Skeleton height={220} radius={radii.xl} />
          </>
        )}
      </View>
    );
  }

  const mix = allCards(p);
  const mixTotal = Math.max(1, mix.fresh + mix.learning + mix.mastered);
  const streakLine =
    p.current_streak === 0
      ? 'Review one card today to start a streak.'
      : p.reviewed_today > 0
        ? `${p.reviewed_today} ${p.reviewed_today === 1 ? 'review' : 'reviews'} today. See you tomorrow!`
        : 'Review today to keep it alive!';
  const upcoming = p.forecast.reduce((sum, f) => sum + f.count, 0);

  return (
    <View style={styles.section}>
      <SectionHeader title="Your progress" />

      <Animated.View entering={FadeInDown.delay(60).springify().damping(15)}>
        <LinearGradient colors={gradients.sunrise} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.streak}>
          <View style={styles.flameBadge}>
            <Flame size={60} lit={p.current_streak > 0} />
          </View>
          <View style={styles.streakText}>
            <View style={styles.streakNumber}>
              <AnimatedNumber value={p.current_streak} variant="hero" color="#FFFFFF" style={styles.bigNumber} />
              <Text variant="subheading" color="#FFFFFF">
                day streak
              </Text>
            </View>
            <Text variant="small" color="rgba(255,255,255,0.92)">
              {streakLine} Best: {p.best_streak} {p.best_streak === 1 ? 'day' : 'days'}.
            </Text>
          </View>
        </LinearGradient>
      </Animated.View>

      <View style={styles.tiles}>
        <StatTile index={0} icon="lightning-bolt" color={colors.primary} value={p.total_reviews} label="Total reviews" />
        <StatTile
          index={1}
          icon="bullseye-arrow"
          color={colors.success}
          value={p.accuracy_30d === null ? 0 : p.accuracy_30d * 100}
          format={(n) => (p.accuracy_30d === null ? '—' : `${Math.round(n)}%`)}
          label="Accuracy (30d)"
        />
      </View>
      <View style={styles.tiles}>
        <StatTile index={2} icon="trophy-outline" color={palette.yellow} value={mix.mastered} label="Mastered" />
        <StatTile index={3} icon="sprout-outline" color={palette.sky} value={mix.learning} label="Learning" />
      </View>

      <Card>
        <Text variant="subheading" style={styles.cardTitle}>
          Last 12 weeks
        </Text>
        <Heatmap activity={p.activity} today={today} />
      </Card>

      {hasCards ? (
        <Card>
          <View style={styles.cardHeader}>
            <Text variant="subheading">Next 7 days</Text>
            <Text variant="caption" tone="subtle">
              {upcoming} {upcoming === 1 ? 'review' : 'reviews'}
            </Text>
          </View>
          <ForecastBars forecast={p.forecast} />
        </Card>
      ) : null}

      {mix.total > 0 ? (
        <Card>
          <Text variant="subheading" style={styles.cardTitle}>
            Card mix · {mix.total.toLocaleString()}
          </Text>
          <View style={styles.mixBar}>
            {[
              { value: mix.fresh, color: colors.textSubtle },
              { value: mix.learning, color: palette.sky },
              { value: mix.mastered, color: palette.yellow },
            ].map((seg, i) =>
              seg.value > 0 ? (
                <View key={i} style={{ flex: seg.value / mixTotal, backgroundColor: seg.color, height: '100%' }} />
              ) : null,
            )}
          </View>
          <View style={styles.legend}>
            <LegendDot color={colors.textSubtle} label={`New ${mix.fresh}`} />
            <LegendDot color={palette.sky} label={`Learning ${mix.learning}`} />
            <LegendDot color={palette.yellow} label={`Mastered ${mix.mastered}`} />
          </View>
        </Card>
      ) : null}
    </View>
  );
}

function LegendDot({ color, label }: { color: string; label: string }) {
  return (
    <View style={styles.legendItem}>
      <View style={[styles.dot, { backgroundColor: color }]} />
      <Text variant="caption" tone="muted">
        {label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  section: { gap: spacing.md },
  streak: { flexDirection: 'row', alignItems: 'center', gap: spacing.xl, padding: spacing.xl, borderRadius: radii.xl },
  flameBadge: {
    width: 92,
    height: 92,
    borderRadius: 32,
    backgroundColor: 'rgba(255,255,255,0.95)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  streakText: { flex: 1, gap: spacing.xs },
  streakNumber: { flexDirection: 'row', alignItems: 'baseline', gap: spacing.sm },
  bigNumber: { fontSize: 52, lineHeight: 56 },
  tiles: { flexDirection: 'row', gap: spacing.md },
  cardTitle: { marginBottom: spacing.lg },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: spacing.lg },
  mixBar: { flexDirection: 'row', height: 16, borderRadius: radii.pill, overflow: 'hidden', gap: 3 },
  legend: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.lg, marginTop: spacing.md },
  legendItem: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  dot: { width: 10, height: 10, borderRadius: 5 },
});

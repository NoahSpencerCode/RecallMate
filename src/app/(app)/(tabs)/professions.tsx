import { RefreshControl, StyleSheet, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';

import { Card } from '@/components/Card';
import { Icon, type IconName } from '@/components/Icon';
import { LoadError } from '@/components/LoadError';
import { Screen } from '@/components/Screen';
import { Skeleton } from '@/components/Skeleton';
import { Text } from '@/components/Text';
import { useProfessions } from '@/features/professions/hooks';
import { ProfessionTile } from '@/features/professions/ProfessionTile';
import { queryClient } from '@/lib/queryClient';
import { useToday } from '@/lib/useToday';
import { enterItem, fonts, palette, radii, spacing, useIsWide, useTheme } from '@/theme';

const STEPS: { icon: IconName; color: string; title: string; text: string }[] = [
  {
    icon: 'map-marker-outline',
    color: palette.sky,
    title: 'Start where you are',
    text: 'Begin at zero, or skip the tiers you already know with a short self-check.',
  },
  {
    icon: 'cards-outline',
    color: palette.pink,
    title: 'Open cards one at a time',
    text: 'Each card joins your review stack. Once nothing is due, open as many as you like.',
  },
  {
    icon: 'stairs-up',
    color: palette.orange,
    title: 'Climb to the top',
    text: 'Your bar fills milestone by milestone as you open and master cards.',
  },
];

/** The Professions tab: whole fields, each one long path of cards from zero to its goal (PhD, or Pro for a craft). */
export default function Professions() {
  const { colors } = useTheme();
  const isWide = useIsWide();
  const today = useToday();
  const professions = useProfessions(today);
  const tileWidth = isWide ? '48.5%' : '100%';
  const active = (professions.data ?? []).filter((p) => !p.archived_on);
  const archived = (professions.data ?? []).filter((p) => p.archived_on);

  return (
    <Screen
      tabBar
      refreshControl={
        <RefreshControl
          refreshing={professions.isRefetching}
          onRefresh={() => {
            void queryClient.invalidateQueries({ queryKey: ['professions'] });
            void queryClient.invalidateQueries({ queryKey: ['profession-detail'] });
          }}
          tintColor={colors.primary}
        />
      }>
      <Animated.View entering={FadeInDown.springify().damping(16)} style={styles.intro}>
        <Text variant="title">Professions</Text>
        <Text variant="body" tone="muted">
          Learn a whole field from zero to expert level. Open cards one at a time, as many as you like; review
          what’s due first.
        </Text>
      </Animated.View>

      {professions.isPending ? (
        <View style={styles.grid}>
          {[0, 1].map((i) => (
            <Skeleton key={i} height={170} radius={radii.xl} width={tileWidth} />
          ))}
        </View>
      ) : professions.isError ? (
        <LoadError title="Couldn’t load professions" onRetry={() => void professions.refetch()} retrying={professions.isFetching} />
      ) : (
        <>
          <View style={styles.grid}>
            {active.map((profession, index) => (
              <Animated.View key={profession.id} entering={enterItem(index)} style={{ width: tileWidth }}>
                <ProfessionTile profession={profession} />
              </Animated.View>
            ))}
          </View>
          {archived.length ? (
            <View style={styles.archived}>
              <Text variant="heading" accessibilityRole="header">
                Archived
              </Text>
              <Text variant="small" tone="muted">
                Out of your reviews, with all your progress kept. Open one to restore it.
              </Text>
              <View style={styles.grid}>
                {archived.map((profession) => (
                  <View key={profession.id} style={{ width: tileWidth }}>
                    <ProfessionTile profession={profession} />
                  </View>
                ))}
              </View>
            </View>
          ) : null}
        </>
      )}

      <Card>
        <Text variant="subheading" style={styles.cardTitle}>
          How Professions work
        </Text>
        <View style={styles.steps}>
          {STEPS.map((step) => (
            <View key={step.title} style={styles.step}>
              <View style={[styles.stepIcon, { backgroundColor: `${step.color}22` }]}>
                <Icon name={step.icon} size={22} color={step.color} />
              </View>
              <View style={styles.stepText}>
                <Text variant="body" style={styles.stepTitle}>
                  {step.title}
                </Text>
                <Text variant="small" tone="muted">
                  {step.text}
                </Text>
              </View>
            </View>
          ))}
        </View>
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  archived: { gap: spacing.sm },
  intro: { gap: spacing.xs },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.md },
  cardTitle: { marginBottom: spacing.lg },
  steps: { gap: spacing.lg },
  step: { flexDirection: 'row', alignItems: 'flex-start', gap: spacing.md },
  stepIcon: { width: 40, height: 40, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  stepText: { flex: 1, gap: 2 },
  stepTitle: { fontFamily: fonts.bold },
});

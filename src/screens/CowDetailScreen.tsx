import React from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {RouteProp} from '@react-navigation/native';
import {RootStackParamList} from '../navigation/AppNavigator';
import {useCows} from '../context/CowContext';
import StatusBadge from '../components/StatusBadge';
import TimelineItem from '../components/TimelineItem';
import {Colors, Fonts, Radius, Spacing} from '../theme';
import {CowEvent} from '../types';

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'CowDetail'>;
  route: RouteProp<RootStackParamList, 'CowDetail'>;
};

function StatCard({
  label,
  value,
  unit,
  icon,
}: {
  label: string;
  value: string | number | undefined;
  unit?: string;
  icon: string;
}) {
  if (value === undefined || value === null) {
    return null;
  }
  return (
    <View style={styles.statCard}>
      <Text style={styles.statIcon}>{icon}</Text>
      <Text style={styles.statValue}>
        {value}
        {unit && <Text style={styles.statUnit}> {unit}</Text>}
      </Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });
}

const CowDetailScreen: React.FC<Props> = ({navigation, route}) => {
  const {getCowById} = useCows();
  const cow = getCowById(route.params.cowId);

  if (!cow) {
    return (
      <View style={styles.notFound}>
        <Text style={styles.notFoundText}>Cow not found</Text>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backLink}>← Go back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  // Sort events newest first for display
  const sortedEvents = [...cow.events].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
  );

  const sexColor = cow.sex === 'Male' ? '#2563EB' : '#DB2777';

  return (
    <View style={styles.screen}>
      {/* Hero header */}
      <View style={styles.hero}>
        <TouchableOpacity
          style={styles.backBtn}
          onPress={() => navigation.goBack()}>
          <Text style={styles.backBtnText}>‹ Back</Text>
        </TouchableOpacity>

        <View style={styles.heroContent}>
          <View style={styles.heroTop}>
            <Text style={styles.earTag}>{cow.earTag}</Text>
            <StatusBadge status={cow.status} />
          </View>

          <View style={styles.heroMeta}>
            <View style={styles.metaItem}>
              <Text style={styles.metaText}>{cow.sex}</Text>
            </View>
            <View style={styles.metaDivider} />
            <View style={styles.metaItem}>
              <Text style={styles.metaText}>{cow.pen}</Text>
            </View>
            <View style={styles.metaDivider} />
            <View style={styles.metaItem}>
              <Text style={styles.metaText}>
                Since {formatDate(cow.createdAt)}
              </Text>
            </View>
          </View>
        </View>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>

        {/* Stats row */}
        <Text style={styles.sectionTitle}>Current Stats</Text>
        <View style={styles.statsRow}>
          <StatCard
            icon="⚖️"
            label="Weight"
            value={cow.weight}
            unit="kg"
          />
          <StatCard
            icon="📈"
            label="Daily Gain"
            value={
              cow.dailyWeightGain !== undefined
                ? cow.dailyWeightGain.toFixed(2)
                : undefined
            }
            unit="kg/day"
          />
          <StatCard
            icon="📋"
            label="Events"
            value={cow.events.length}
          />
        </View>

        {!cow.weight && !cow.dailyWeightGain && (
          <View style={styles.noStats}>
            <Text style={styles.noStatsText}>
              No weight data recorded yet
            </Text>
          </View>
        )}

        {/* Timeline */}
        <Text style={styles.sectionTitle}>Event Timeline</Text>
        <View style={styles.timeline}>
          {sortedEvents.map((event: CowEvent, index: number) => (
            <TimelineItem
              key={event.id}
              event={event}
              isLast={index === sortedEvents.length - 1}
            />
          ))}
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  notFound: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.md,
  },
  notFoundText: {
    fontSize: 18,
    color: Colors.textSecondary,
  },
  backLink: {
    color: Colors.primaryLight,
    fontSize: 16,
    fontWeight: '600',
  },
  hero: {
    backgroundColor: Colors.primary,
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.xl,
    paddingBottom: Spacing.lg,
  },
  backBtn: {
    marginBottom: Spacing.md,
  },
  backBtnText: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 16,
    fontWeight: '600',
  },
  heroContent: {
    gap: Spacing.sm,
  },
  heroTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  earTag: {
    fontSize: 28,
    fontFamily: Fonts.heading,
    fontWeight: '700',
    color: Colors.textInverse,
    letterSpacing: 1,
  },
  heroMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    flexWrap: 'wrap',
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  sexSymbol: {
    fontSize: 16,
    fontWeight: '700',
  },
  metaText: {
    color: 'rgba(255,255,255,0.85)',
    fontSize: 14,
  },
  metaDivider: {
    width: 1,
    height: 12,
    backgroundColor: 'rgba(255,255,255,0.3)',
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    padding: Spacing.lg,
    paddingBottom: Spacing.xxl,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginBottom: Spacing.md,
    marginTop: Spacing.sm,
  },
  statsRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
    marginBottom: Spacing.lg,
  },
  statCard: {
    flex: 1,
    backgroundColor: Colors.surface,
    borderRadius: Radius.md,
    padding: Spacing.md,
    alignItems: 'center',
    gap: 4,
    shadowColor: Colors.shadow,
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 1,
    shadowRadius: 4,
    elevation: 2,
  },
  statIcon: {
    fontSize: 20,
  },
  statValue: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  statUnit: {
    fontSize: 12,
    fontWeight: '400',
    color: Colors.textMuted,
  },
  statLabel: {
    fontSize: 11,
    color: Colors.textMuted,
    textAlign: 'center',
    fontWeight: '500',
  },
  noStats: {
    backgroundColor: Colors.surfaceAlt,
    borderRadius: Radius.md,
    padding: Spacing.md,
    alignItems: 'center',
    marginBottom: Spacing.lg,
  },
  noStatsText: {
    color: Colors.textMuted,
    fontSize: 14,
  },
  timeline: {
    backgroundColor: Colors.surface,
    borderRadius: Radius.md,
    padding: Spacing.md,
    shadowColor: Colors.shadow,
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 1,
    shadowRadius: 4,
    elevation: 2,
  },
});

export default CowDetailScreen;

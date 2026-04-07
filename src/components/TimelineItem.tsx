// TimelineItem componentimport React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {CowEvent, EventType} from '../types';
import {Colors, Radius, Spacing} from '../theme';

interface Props {
  event: CowEvent;
  isLast: boolean;
}

const EVENT_CONFIG: Record<
  EventType,
  {icon: string; color: string; label: string}
> = {
  created: {icon: '🐄', color: Colors.eventCreated, label: 'Registered'},
  weight_check: {icon: '⚖️', color: Colors.eventWeight, label: 'Weight Check'},
  treatment: {icon: '💊', color: Colors.eventTreatment, label: 'Treatment'},
  moved: {icon: '🔀', color: Colors.eventMoved, label: 'Moved'},
  death: {icon: '✝️', color: Colors.eventDeath, label: 'Death'},
};

function formatDate(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

const TimelineItem: React.FC<Props> = ({event, isLast}) => {
  const config = EVENT_CONFIG[event.type];

  return (
    <View style={styles.container}>
      {/* Left: icon + vertical line */}
      <View style={styles.leftCol}>
        <View style={[styles.iconCircle, {borderColor: config.color}]}>
          <Text style={styles.icon}>{config.icon}</Text>
        </View>
        {!isLast && <View style={styles.line} />}
      </View>

      {/* Right: content */}
      <View style={styles.content}>
        <View style={styles.headerRow}>
          <Text style={[styles.eventType, {color: config.color}]}>
            {config.label}
          </Text>
          <Text style={styles.date}>{formatDate(event.date)}</Text>
        </View>
        <Text style={styles.description}>{event.description}</Text>
        {event.weight !== undefined && (
          <View style={styles.metaChip}>
            <Text style={styles.metaText}>⚖️ {event.weight} kg</Text>
          </View>
        )}
        {event.pen && (
          <View style={styles.metaChip}>
            <Text style={styles.metaText}>🏠 {event.pen}</Text>
          </View>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    minHeight: 60,
  },
  leftCol: {
    alignItems: 'center',
    width: 44,
    marginRight: Spacing.md,
  },
  iconCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 2,
    backgroundColor: Colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    fontSize: 16,
  },
  line: {
    flex: 1,
    width: 2,
    backgroundColor: Colors.border,
    marginTop: 4,
    marginBottom: 0,
  },
  content: {
    flex: 1,
    paddingBottom: Spacing.lg,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  eventType: {
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  date: {
    fontSize: 12,
    color: Colors.textMuted,
  },
  description: {
    fontSize: 14,
    color: Colors.textSecondary,
    lineHeight: 20,
  },
  metaChip: {
    alignSelf: 'flex-start',
    marginTop: 6,
    backgroundColor: Colors.surfaceAlt,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 3,
    borderRadius: Radius.sm,
  },
  metaText: {
    fontSize: 12,
    color: Colors.textSecondary,
    fontWeight: '500',
  },
});

export default TimelineItem;

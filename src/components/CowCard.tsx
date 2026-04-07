// CowCard componentimport React from 'react';
import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {Cow} from '../types';
import {Colors, Fonts, Radius, Spacing} from '../theme';
import StatusBadge from './StatusBadge';

interface Props {
  cow: Cow;
  onPress: () => void;
}

const sexColor = (sex: Cow['sex']) =>
  sex === 'Male' ? '#2563EB' : '#DB2777';

function formatDate(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

const CowCard: React.FC<Props> = ({cow, onPress}) => {
  return (
    <TouchableOpacity
      style={styles.card}
      onPress={onPress}
      activeOpacity={0.75}>
      {/* Left accent bar based on status */}
      <View
        style={[
          styles.accentBar,
          {
            backgroundColor:
              cow.status === 'Active'
                ? Colors.statusActive
                : cow.status === 'In Treatment'
                ? Colors.statusTreatment
                : Colors.statusDeceased,
          },
        ]}
      />

      <View style={styles.content}>
        {/* Top row: tag + sex icon */}
        <View style={styles.topRow}>
          <Text style={styles.earTag}>{cow.earTag}</Text>
          <View style={styles.sexChip}>
            <Text style={[styles.sexLabel, {color: sexColor(cow.sex)}]}>
              {cow.sex}
            </Text>
          </View>
        </View>

        {/* Mid row: pen + status */}
        <View style={styles.midRow}>
          <View style={styles.penChip}>
            <Text style={styles.penIcon}>🏠</Text>
            <Text style={styles.penLabel}>{cow.pen}</Text>
          </View>
          <StatusBadge status={cow.status} size="sm" />
        </View>

        {/* Bottom row: last event */}
        <View style={styles.bottomRow}>
          <Text style={styles.dateLabel}>Last event: </Text>
          <Text style={styles.dateValue}>{formatDate(cow.lastEventDate)}</Text>
          {cow.weight && (
            <Text style={styles.weight}> · {cow.weight} kg</Text>
          )}
        </View>
      </View>

      {/* Chevron */}
      <Text style={styles.chevron}>›</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: Colors.surface,
    borderRadius: Radius.md,
    marginHorizontal: Spacing.md,
    marginVertical: Spacing.xs,
    overflow: 'hidden',
    shadowColor: Colors.shadow,
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 1,
    shadowRadius: 6,
    elevation: 3,
  },
  accentBar: {
    width: 4,
  },
  content: {
    flex: 1,
    padding: Spacing.md,
    gap: Spacing.xs,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  earTag: {
    fontSize: 17,
    fontFamily: Fonts.heading,
    fontWeight: '700',
    color: Colors.textPrimary,
    letterSpacing: 0.5,
  },
  sexChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  sexIcon: {
    fontSize: 15,
    fontWeight: '700',
  },
  sexLabel: {
    fontSize: 13,
    fontWeight: '600',
  },
  midRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 2,
  },
  penChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  penIcon: {
    fontSize: 12,
  },
  penLabel: {
    fontSize: 13,
    color: Colors.textSecondary,
    fontWeight: '500',
  },
  bottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  dateLabel: {
    fontSize: 12,
    color: Colors.textMuted,
  },
  dateValue: {
    fontSize: 12,
    color: Colors.textSecondary,
    fontWeight: '500',
  },
  weight: {
    fontSize: 12,
    color: Colors.textMuted,
  },
  chevron: {
    alignSelf: 'center',
    paddingRight: Spacing.md,
    fontSize: 24,
    color: Colors.textMuted,
  },
});

export default CowCard;

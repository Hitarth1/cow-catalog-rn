// StatusBadge componentimport React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {CowStatus} from '../types';
import {Colors, Radius, Spacing} from '../theme';

interface Props {
  status: CowStatus;
  size?: 'sm' | 'md';
}

const statusConfig: Record<
  CowStatus,
  {label: string; color: string; bg: string; dot: string}
> = {
  Active: {
    label: 'Active',
    color: Colors.statusActive,
    bg: Colors.statusActiveBg,
    dot: Colors.statusActive,
  },
  'In Treatment': {
    label: 'In Treatment',
    color: Colors.statusTreatment,
    bg: Colors.statusTreatmentBg,
    dot: Colors.statusTreatment,
  },
  Deceased: {
    label: 'Deceased',
    color: Colors.statusDeceased,
    bg: Colors.statusDeceasedBg,
    dot: Colors.statusDeceased,
  },
};

const StatusBadge: React.FC<Props> = ({status, size = 'md'}) => {
  const config = statusConfig[status];
  const isSmall = size === 'sm';

  return (
    <View
      style={[
        styles.badge,
        {backgroundColor: config.bg},
        isSmall && styles.badgeSm,
      ]}>
      <View style={[styles.dot, {backgroundColor: config.dot}]} />
      <Text
        style={[
          styles.label,
          {color: config.color},
          isSmall && styles.labelSm,
        ]}>
        {config.label}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.sm + 2,
    paddingVertical: Spacing.xs,
    borderRadius: Radius.full,
    gap: Spacing.xs,
  },
  badgeSm: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: 2,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    letterSpacing: 0.2,
  },
  labelSm: {
    fontSize: 11,
  },
});

export default StatusBadge;

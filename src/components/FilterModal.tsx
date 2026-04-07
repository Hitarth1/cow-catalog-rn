// FilterModal component
import React, {useCallback} from 'react';
import {
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {CowStatus, FilterState} from '../types';
import {Colors, Radius, Spacing} from '../theme';

interface Props {
  visible: boolean;
  filters: FilterState;
  allPens: string[];
  onApply: (filters: FilterState) => void;
  onClose: () => void;
}

const STATUSES: Array<CowStatus | 'All'> = [
  'All',
  'Active',
  'In Treatment',
  'Deceased',
];

const FilterModal: React.FC<Props> = ({
  visible,
  filters,
  allPens,
  onApply,
  onClose,
}) => {
  const [local, setLocal] = React.useState<FilterState>(filters);

  // Sync when opened
  React.useEffect(() => {
    if (visible) {
      setLocal(filters);
    }
  }, [visible, filters]);

  const handleApply = useCallback(() => {
    onApply(local);
    onClose();
  }, [local, onApply, onClose]);

  const handleReset = useCallback(() => {
    const reset: FilterState = {status: 'All', pen: 'All'};
    setLocal(reset);
    onApply(reset);
    onClose();
  }, [onApply, onClose]);

  const activeFilterCount =
    (filters.status !== 'All' ? 1 : 0) + (filters.pen !== 'All' ? 1 : 0);

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}>
      <TouchableOpacity
        style={styles.backdrop}
        activeOpacity={1}
        onPress={onClose}
      />
      <View style={styles.sheet}>
        {/* Handle */}
        <View style={styles.handle} />

        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Filters</Text>
          {activeFilterCount > 0 && (
            <TouchableOpacity onPress={handleReset}>
              <Text style={styles.reset}>Reset all</Text>
            </TouchableOpacity>
          )}
        </View>

        <ScrollView showsVerticalScrollIndicator={false}>
          {/* Status filter */}
          <Text style={styles.sectionLabel}>Status</Text>
          <View style={styles.chips}>
            {STATUSES.map(s => (
              <TouchableOpacity
                key={s}
                style={[
                  styles.chip,
                  local.status === s && styles.chipActive,
                ]}
                onPress={() => setLocal(prev => ({...prev, status: s}))}>
                <Text
                  style={[
                    styles.chipText,
                    local.status === s && styles.chipTextActive,
                  ]}>
                  {s}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Pen filter */}
          <Text style={styles.sectionLabel}>Pen</Text>
          <View style={styles.chips}>
            {['All', ...allPens].map(p => (
              <TouchableOpacity
                key={p}
                style={[styles.chip, local.pen === p && styles.chipActive]}
                onPress={() => setLocal(prev => ({...prev, pen: p}))}>
                <Text
                  style={[
                    styles.chipText,
                    local.pen === p && styles.chipTextActive,
                  ]}>
                  {p}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>

        {/* Apply button */}
        <TouchableOpacity style={styles.applyBtn} onPress={handleApply}>
          <Text style={styles.applyText}>Apply Filters</Text>
        </TouchableOpacity>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: Colors.overlay,
  },
  sheet: {
    backgroundColor: Colors.surface,
    borderTopLeftRadius: Radius.xl,
    borderTopRightRadius: Radius.xl,
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.xl + 10,
    maxHeight: '70%',
  },
  handle: {
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: Colors.border,
    alignSelf: 'center',
    marginVertical: Spacing.sm,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  reset: {
    fontSize: 14,
    color: Colors.primaryLight,
    fontWeight: '600',
  },
  sectionLabel: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.textMuted,
    letterSpacing: 1,
    textTransform: 'uppercase',
    marginBottom: Spacing.sm,
    marginTop: Spacing.md,
  },
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
  },
  chip: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs + 2,
    borderRadius: Radius.full,
    borderWidth: 1.5,
    borderColor: Colors.border,
    backgroundColor: Colors.background,
  },
  chipActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  chipText: {
    fontSize: 14,
    color: Colors.textSecondary,
    fontWeight: '500',
  },
  chipTextActive: {
    color: Colors.textInverse,
    fontWeight: '600',
  },
  applyBtn: {
    backgroundColor: Colors.primary,
    borderRadius: Radius.md,
    paddingVertical: Spacing.md,
    alignItems: 'center',
    marginTop: Spacing.lg,
  },
  applyText: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.textInverse,
    letterSpacing: 0.3,
  },
});

export default FilterModal;

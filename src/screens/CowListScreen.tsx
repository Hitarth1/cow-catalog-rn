import React, {useCallback, useState} from 'react';
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  StatusBar,
} from 'react-native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {RootStackParamList} from '../navigation/AppNavigator';
import {useCows} from '../context/CowContext';
import CowCard from '../components/CowCard';
import FilterModal from '../components/FilterModal';
import {Colors, Fonts, Radius, Spacing} from '../theme';
import {Cow} from '../types';

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'CowList'>;
};

const CowListScreen: React.FC<Props> = ({navigation}) => {
  const {state, filteredCows, setSearch, setFilters, allPens} = useCows();
  const [filterVisible, setFilterVisible] = useState(false);

  const activeFilterCount =
    (state.filters.status !== 'All' ? 1 : 0) +
    (state.filters.pen !== 'All' ? 1 : 0);

  const handleCowPress = useCallback(
    (cow: Cow) => {
      navigation.navigate('CowDetail', {cowId: cow.id});
    },
    [navigation],
  );

  const renderItem = useCallback(
    ({item}: {item: Cow}) => (
      <CowCard cow={item} onPress={() => handleCowPress(item)} />
    ),
    [handleCowPress],
  );

  const renderEmpty = () => (
    <View style={styles.empty}>
      <Text style={styles.emptyIcon}>🐄</Text>
      <Text style={styles.emptyTitle}>No cows found</Text>
      <Text style={styles.emptySubtitle}>
        {state.searchQuery || activeFilterCount > 0
          ? 'Try adjusting your search or filters'
          : 'Add your first cow to get started'}
      </Text>
    </View>
  );

  const renderHeader = () => (
    <View style={styles.listHeader}>
      <Text style={styles.resultCount}>
        {filteredCows.length} cow{filteredCows.length !== 1 ? 's' : ''}
        {activeFilterCount > 0 && ' (filtered)'}
      </Text>
    </View>
  );

  if (state.loading) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color={Colors.primary} />
        <Text style={styles.loadingText}>Loading catalog…</Text>
      </View>
    );
  }

  return (
    <View style={styles.screen}>
      <StatusBar barStyle="light-content" backgroundColor={Colors.primary} />

      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>Cow Catalog</Text>
          <Text style={styles.headerSub}>
            {state.cows.length} animals registered
          </Text>
        </View>
        <TouchableOpacity
          style={styles.addBtn}
          onPress={() => navigation.navigate('AddCow')}
          activeOpacity={0.8}>
          <Text style={styles.addBtnText}>+ Add</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.searchBar}>
        <View style={styles.searchInputWrap}>
          <TextInput
            style={styles.searchInput}
            placeholder="Search by tag number…"
            placeholderTextColor={Colors.textMuted}
            value={state.searchQuery}
            onChangeText={setSearch}
            autoCorrect={false}
            autoCapitalize="characters"
            returnKeyType="search"
          />
          {state.searchQuery.length > 0 && (
            <TouchableOpacity onPress={() => setSearch('')}>
              <Text style={styles.clearBtn}>✕</Text>
            </TouchableOpacity>
          )}
        </View>

        <TouchableOpacity
          style={[
            styles.filterBtn,
            activeFilterCount > 0 && styles.filterBtnActive,
          ]}
          onPress={() => setFilterVisible(true)}
          activeOpacity={0.8}>
          <Text style={styles.addBtnText}>Filter</Text>
          {activeFilterCount > 0 && (
            <View style={styles.filterBadge}>
              <Text style={styles.filterBadgeText}>{activeFilterCount}</Text>
            </View>
          )}
        </TouchableOpacity>
      </View>

      {activeFilterCount > 0 && (
        <View style={styles.activePills}>
          {state.filters.status !== 'All' && (
            <TouchableOpacity
              style={styles.pill}
              onPress={() =>
                setFilters({...state.filters, status: 'All'})
              }>
              <Text style={styles.pillText}>{state.filters.status} ✕</Text>
            </TouchableOpacity>
          )}
          {state.filters.pen !== 'All' && (
            <TouchableOpacity
              style={styles.pill}
              onPress={() => setFilters({...state.filters, pen: 'All'})}>
              <Text style={styles.pillText}>{state.filters.pen} ✕</Text>
            </TouchableOpacity>
          )}
        </View>
      )}

      <FlatList
        data={filteredCows}
        keyExtractor={item => item.id}
        renderItem={renderItem}
        ListHeaderComponent={renderHeader}
        ListEmptyComponent={renderEmpty}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      />

      {/* Filter modal */}
      <FilterModal
        visible={filterVisible}
        filters={state.filters}
        allPens={allPens}
        onApply={setFilters}
        onClose={() => setFilterVisible(false)}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  loading: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.background,
    gap: Spacing.md,
  },
  loadingText: {
    color: Colors.textSecondary,
    fontSize: 15,
  },
  header: {
    backgroundColor: Colors.primary,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.xl,
    paddingBottom: Spacing.lg,
  },
  headerTitle: {
    fontSize: 22,
    fontFamily: Fonts.heading,
    fontWeight: '700',
    color: Colors.textInverse,
    letterSpacing: 0.5,
  },
  headerSub: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.7)',
    marginTop: 2,
  },
  addBtn: {
    backgroundColor: Colors.accent,
    paddingHorizontal: Spacing.md + 4,
    paddingVertical: Spacing.sm,
    borderRadius: Radius.full,
  },
  addBtnText: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.primary,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    gap: Spacing.sm,
    backgroundColor: Colors.primary,
    paddingBottom: Spacing.md,
  },
  searchInputWrap: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderRadius: Radius.full,
    paddingHorizontal: Spacing.md,
    height: 44,
    gap: Spacing.sm,
  },
  searchIcon: {
    fontSize: 15,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    color: Colors.textInverse,
    height: '100%',
  },
  clearBtn: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.7)',
    paddingHorizontal: 2,
  },
  filterBtn: {
    width: 44,
    height: 44,
    borderRadius: Radius.full,
    backgroundColor: 'rgba(255,255,255,0.15)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  filterBtnActive: {
    backgroundColor: Colors.accent,
  },
  filterIcon: {
    fontSize: 18,
  },
  filterBadge: {
    position: 'absolute',
    top: 2,
    right: 2,
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: Colors.statusDeceased,
    alignItems: 'center',
    justifyContent: 'center',
  },
  filterBadgeText: {
    fontSize: 10,
    color: '#fff',
    fontWeight: '700',
  },
  activePills: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    gap: Spacing.sm,
    backgroundColor: Colors.surfaceAlt,
  },
  pill: {
    backgroundColor: Colors.primary,
    paddingHorizontal: Spacing.sm + 2,
    paddingVertical: 4,
    borderRadius: Radius.full,
  },
  pillText: {
    fontSize: 12,
    color: Colors.textInverse,
    fontWeight: '600',
  },
  list: {
    paddingTop: Spacing.sm,
    paddingBottom: Spacing.xl,
  },
  listHeader: {
    paddingHorizontal: Spacing.md + 4,
    paddingBottom: Spacing.xs,
  },
  resultCount: {
    fontSize: 13,
    color: Colors.textMuted,
    fontWeight: '500',
  },
  empty: {
    alignItems: 'center',
    paddingTop: Spacing.xxl * 2,
    gap: Spacing.sm,
  },
  emptyIcon: {
    fontSize: 52,
    marginBottom: Spacing.sm,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  emptySubtitle: {
    fontSize: 14,
    color: Colors.textMuted,
    textAlign: 'center',
    paddingHorizontal: Spacing.xl,
    lineHeight: 21,
  },
});

export default CowListScreen;

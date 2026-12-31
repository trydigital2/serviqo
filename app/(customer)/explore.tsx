import React, { useMemo, useState } from 'react';
import {
  FlatList,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Search, SlidersHorizontal, X, Star, MapPin } from 'lucide-react-native';
import { Colors } from '../../constants/theme';
import { useApp } from '../../contexts/AppContext';
import { ProviderCard } from '../../components/ProviderCard';
import { EmptyState } from '../../components/EmptyState';
import { LocationModal } from '../../components/LocationModal';

type SortOption = 'distance' | 'rating' | 'price_low' | 'popular';

const SORT_OPTIONS: { key: SortOption; label: string }[] = [
  { key: 'popular', label: 'Popular' },
  { key: 'distance', label: 'Nearest' },
  { key: 'rating', label: 'Top Rated' },
  { key: 'price_low', label: 'Price: Low' },
];

const RATING_FILTERS = [0, 4.5, 4.7, 4.8];
const PRICE_FILTERS = [0, 300, 500, 1000];

export default function ExploreScreen() {
  const router = useRouter();
  const { colors, isDark, categories, providers, preferences, updatePreferences } = useApp();

  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState<SortOption>('distance');
  const [minRating, setMinRating] = useState(0);
  const [maxPrice, setMaxPrice] = useState(0);
  const [onlyAvailable, setOnlyAvailable] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [locationModalVisible, setLocationModalVisible] = useState(false);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const locKey =
      preferences.selectedLocation === 'All Moga Areas'
        ? ''
        : preferences.selectedLocation.split(',')[0].toLowerCase();

    let list = providers.filter((p) => {
      if (selectedCategory !== 'all' && p.category !== selectedCategory) return false;
      if (locKey && !p.location.toLowerCase().includes(locKey)) return false;
      if (minRating > 0 && p.rating < minRating) return false;
      if (maxPrice > 0 && p.startingPrice > maxPrice) return false;
      if (onlyAvailable && !p.available) return false;
      if (q) {
        const hay = [
          p.name,
          p.categoryName,
          p.location,
          p.description,
          ...p.services.map((s) => s.name),
        ]
          .join(' ')
          .toLowerCase();
        return hay.includes(q);
      }
      return true;
    });

    if (sortBy === 'distance') list = [...list].sort((a, b) => a.distance - b.distance);
    if (sortBy === 'rating') list = [...list].sort((a, b) => b.rating - a.rating);
    if (sortBy === 'price_low') list = [...list].sort((a, b) => a.startingPrice - b.startingPrice);
    if (sortBy === 'popular') list = [...list].sort((a, b) => b.completedJobs - a.completedJobs);

    return list;
  }, [providers, query, selectedCategory, sortBy, minRating, maxPrice, onlyAvailable, preferences.selectedLocation]);

  const activeFilterCount =
    (minRating > 0 ? 1 : 0) +
    (maxPrice > 0 ? 1 : 0) +
    (onlyAvailable ? 1 : 0) +
    (preferences.selectedLocation !== 'All Moga Areas' ? 1 : 0);

  const clearAll = () => {
    setQuery('');
    setSelectedCategory('all');
    setMinRating(0);
    setMaxPrice(0);
    setOnlyAvailable(false);
    updatePreferences({ selectedLocation: 'All Moga Areas' });
  };

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]} edges={['top']}>
      <View style={styles.topSection}>
        <View style={styles.titleRow}>
          <Text style={[styles.title, { color: colors.text }]}>Explore Services</Text>
          <TouchableOpacity
            onPress={() => setLocationModalVisible(true)}
            style={[styles.locChip, { backgroundColor: colors.surface, borderColor: colors.border }]}
          >
            <MapPin size={13} color={Colors.primary} />
            <Text style={[styles.locText, { color: colors.text }]} numberOfLines={1}>
              {preferences.selectedLocation === 'All Moga Areas'
                ? 'All Moga'
                : preferences.selectedLocation.split(',')[0]}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Search Input */}
        <View style={styles.searchRow}>
          <View
            style={[
              styles.searchBox,
              { backgroundColor: colors.surface, borderColor: colors.border },
            ]}
          >
            <Search size={18} color={colors.textMuted} />
            <TextInput
              value={query}
              onChangeText={setQuery}
              placeholder="Search name, category, or Moga area"
              placeholderTextColor={colors.textMuted}
              style={[styles.input, { color: colors.text }]}
            />
            {query.length > 0 && (
              <TouchableOpacity onPress={() => setQuery('')}>
                <X size={16} color={colors.textMuted} />
              </TouchableOpacity>
            )}
          </View>

          <TouchableOpacity
            onPress={() => setShowFilters((v) => !v)}
            style={[
              styles.filterBtn,
              {
                backgroundColor: showFilters || activeFilterCount > 0 ? Colors.primary : colors.surface,
                borderColor: showFilters || activeFilterCount > 0 ? Colors.primary : colors.border,
              },
            ]}
          >
            <SlidersHorizontal
              size={18}
              color={showFilters || activeFilterCount > 0 ? '#FFFFFF' : colors.text}
            />
            {activeFilterCount > 0 && (
              <View style={styles.filterCount}>
                <Text style={styles.filterCountText}>{activeFilterCount}</Text>
              </View>
            )}
          </TouchableOpacity>
        </View>

        {/* Category Pills */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ gap: 8 }}
        >
          <TouchableOpacity
            onPress={() => setSelectedCategory('all')}
            style={[
              styles.pill,
              {
                backgroundColor: selectedCategory === 'all' ? Colors.primary : colors.surface,
                borderColor: selectedCategory === 'all' ? Colors.primary : colors.border,
              },
            ]}
          >
            <Text
              style={[
                styles.pillText,
                { color: selectedCategory === 'all' ? '#FFFFFF' : colors.textSecondary },
              ]}
            >
              All
            </Text>
          </TouchableOpacity>

          {categories.map((cat) => {
            const active = selectedCategory === cat.slug;
            return (
              <TouchableOpacity
                key={cat.id}
                onPress={() => setSelectedCategory(cat.slug)}
                style={[
                  styles.pill,
                  {
                    backgroundColor: active ? Colors.primary : colors.surface,
                    borderColor: active ? Colors.primary : colors.border,
                  },
                ]}
              >
                <Text
                  style={[
                    styles.pillText,
                    { color: active ? '#FFFFFF' : colors.textSecondary },
                  ]}
                >
                  {cat.shortName}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* Sort Chips */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ gap: 8 }}
        >
          {SORT_OPTIONS.map((opt) => {
            const active = sortBy === opt.key;
            return (
              <TouchableOpacity
                key={opt.key}
                onPress={() => setSortBy(opt.key)}
                style={[
                  styles.sortChip,
                  {
                    backgroundColor: active ? (isDark ? '#1E1B4B' : Colors.primaryLight) : 'transparent',
                    borderColor: active ? Colors.primary : colors.border,
                  },
                ]}
              >
                <Text
                  style={[
                    styles.sortText,
                    { color: active ? Colors.primary : colors.textMuted },
                  ]}
                >
                  {opt.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* Expandable Filter Panel */}
        {showFilters && (
          <View
            style={[
              styles.filterPanel,
              { backgroundColor: colors.card, borderColor: colors.border },
            ]}
          >
            <View style={styles.filterGroup}>
              <Text style={[styles.filterLabel, { color: colors.text }]}>Minimum Rating</Text>
              <View style={styles.filterRow}>
                {RATING_FILTERS.map((val) => {
                  const active = minRating === val;
                  return (
                    <TouchableOpacity
                      key={val}
                      onPress={() => setMinRating(val)}
                      style={[
                        styles.miniChip,
                        {
                          backgroundColor: active ? Colors.primary : colors.inputBg,
                        },
                      ]}
                    >
                      {val > 0 && (
                        <Star size={11} color={active ? '#FFFFFF' : '#F59E0B'} fill={active ? '#FFFFFF' : '#F59E0B'} />
                      )}
                      <Text
                        style={[
                          styles.miniChipText,
                          { color: active ? '#FFFFFF' : colors.textSecondary },
                        ]}
                      >
                        {val === 0 ? 'Any' : `${val}+`}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
            </View>

            <View style={styles.filterGroup}>
              <Text style={[styles.filterLabel, { color: colors.text }]}>Max Starting Price</Text>
              <View style={styles.filterRow}>
                {PRICE_FILTERS.map((val) => {
                  const active = maxPrice === val;
                  return (
                    <TouchableOpacity
                      key={val}
                      onPress={() => setMaxPrice(val)}
                      style={[
                        styles.miniChip,
                        { backgroundColor: active ? Colors.primary : colors.inputBg },
                      ]}
                    >
                      <Text
                        style={[
                          styles.miniChipText,
                          { color: active ? '#FFFFFF' : colors.textSecondary },
                        ]}
                      >
                        {val === 0 ? 'Any' : `≤ ₹${val}`}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
            </View>

            <View style={styles.filterFooter}>
              <TouchableOpacity
                onPress={() => setOnlyAvailable((v) => !v)}
                style={[
                  styles.miniChip,
                  { backgroundColor: onlyAvailable ? Colors.success : colors.inputBg },
                ]}
              >
                <Text
                  style={[
                    styles.miniChipText,
                    { color: onlyAvailable ? '#FFFFFF' : colors.textSecondary },
                  ]}
                >
                  Available Now Only
                </Text>
              </TouchableOpacity>

              <TouchableOpacity onPress={clearAll}>
                <Text style={[styles.resetText, { color: Colors.primary }]}>Reset All</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}

        <Text style={[styles.resultCount, { color: colors.textMuted }]}>
          Showing {results.length} sample professional{results.length === 1 ? '' : 's'}
        </Text>
      </View>

      <FlatList
        data={results}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <ProviderCard
            provider={item}
            onPress={() =>
              router.push({
                pathname: '/provider/[id]',
                params: { id: item.id },
              })
            }
          />
        )}
        ListEmptyComponent={
          <EmptyState
            icon={<Search size={28} color={Colors.primary} />}
            title="No matching professionals"
            subtitle="Try clearing your area or price filters to see all sample service providers in Moga."
            actionLabel="Clear Filters"
            onAction={clearAll}
          />
        }
      />

      <LocationModal
        visible={locationModalVisible}
        selectedLocation={preferences.selectedLocation}
        onSelect={(selectedLocation) => updatePreferences({ selectedLocation })}
        onClose={() => setLocationModalVisible(false)}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  topSection: {
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 10,
    gap: 10,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
  },
  locChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
    borderWidth: 1,
    maxWidth: 150,
  },
  locText: {
    fontSize: 12,
    fontWeight: '600',
  },
  searchRow: {
    flexDirection: 'row',
    gap: 8,
    alignItems: 'center',
  },
  searchBox: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 12,
    borderRadius: 14,
    borderWidth: 1,
    height: 46,
  },
  input: {
    flex: 1,
    fontSize: 14,
  },
  filterBtn: {
    width: 46,
    height: 46,
    borderRadius: 14,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  filterCount: {
    position: 'absolute',
    top: -4,
    right: -4,
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: '#EF4444',
    alignItems: 'center',
    justifyContent: 'center',
  },
  filterCountText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '800',
  },
  pill: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 999,
    borderWidth: 1,
  },
  pillText: {
    fontSize: 12,
    fontWeight: '600',
  },
  sortChip: {
    paddingHorizontal: 11,
    paddingVertical: 5,
    borderRadius: 8,
    borderWidth: 1,
  },
  sortText: {
    fontSize: 12,
    fontWeight: '600',
  },
  filterPanel: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 12,
    gap: 10,
  },
  filterGroup: { gap: 6 },
  filterLabel: { fontSize: 12, fontWeight: '700' },
  filterRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  miniChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 10,
  },
  miniChipText: {
    fontSize: 12,
    fontWeight: '600',
  },
  filterFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 2,
  },
  resetText: {
    fontSize: 13,
    fontWeight: '700',
  },
  resultCount: {
    fontSize: 12,
    fontWeight: '500',
  },
  list: {
    paddingHorizontal: 16,
    paddingBottom: 24,
    gap: 10,
  },
});

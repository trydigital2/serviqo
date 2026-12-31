import React, { useMemo, useState } from 'react';
import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft, Star } from 'lucide-react-native';
import { Colors } from '../../constants/theme';
import { useApp } from '../../contexts/AppContext';
import { ProviderCard } from '../../components/ProviderCard';
import { EmptyState } from '../../components/EmptyState';
import { CategoryIcon } from '../../components/CategoryIcon';

export default function CategoryScreen() {
  const router = useRouter();
  const { slug } = useLocalSearchParams<{ slug: string }>();
  const { colors, isDark, categories, providers } = useApp();

  const [minRating, setMinRating] = useState(0);
  const [maxPrice, setMaxPrice] = useState(0);
  const [onlyAvailable, setOnlyAvailable] = useState(false);

  const category = categories.find((c) => c.slug === slug);

  const filtered = useMemo(() => {
    return providers
      .filter((p) => {
        if (p.category !== slug) return false;
        if (minRating > 0 && p.rating < minRating) return false;
        if (maxPrice > 0 && p.startingPrice > maxPrice) return false;
        if (onlyAvailable && !p.available) return false;
        return true;
      })
      .sort((a, b) => b.rating - a.rating);
  }, [providers, slug, minRating, maxPrice, onlyAvailable]);

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => router.back()}
          style={[styles.backBtn, { backgroundColor: colors.surface, borderColor: colors.border }]}
        >
          <ArrowLeft size={20} color={colors.text} />
        </TouchableOpacity>

        <View style={{ flex: 1 }}>
          <Text style={[styles.title, { color: colors.text }]}>
            {category?.name ?? 'Category'}
          </Text>
          <Text style={[styles.subtitle, { color: colors.textMuted }]} numberOfLines={1}>
            {category?.description ?? 'Browse sample professionals'}
          </Text>
        </View>

        {category && (
          <View
            style={[
              styles.catBadge,
              { backgroundColor: isDark ? category.bgDark : category.bgLight },
            ]}
          >
            <CategoryIcon name={category.iconName} size={20} color={category.color} />
          </View>
        )}
      </View>

      {/* Filters */}
      <View style={styles.filterBar}>
        {[0, 4.7, 4.8].map((val) => {
          const active = minRating === val;
          return (
            <TouchableOpacity
              key={`r-${val}`}
              onPress={() => setMinRating(val)}
              style={[
                styles.chip,
                {
                  backgroundColor: active ? Colors.primary : colors.surface,
                  borderColor: active ? Colors.primary : colors.border,
                },
              ]}
            >
              {val > 0 && (
                <Star
                  size={12}
                  color={active ? '#FFFFFF' : '#F59E0B'}
                  fill={active ? '#FFFFFF' : '#F59E0B'}
                />
              )}
              <Text style={[styles.chipText, { color: active ? '#FFFFFF' : colors.textSecondary }]}>
                {val === 0 ? 'All Ratings' : `${val}+`}
              </Text>
            </TouchableOpacity>
          );
        })}

        <TouchableOpacity
          onPress={() => setMaxPrice((p) => (p === 400 ? 0 : 400))}
          style={[
            styles.chip,
            {
              backgroundColor: maxPrice === 400 ? Colors.primary : colors.surface,
              borderColor: maxPrice === 400 ? Colors.primary : colors.border,
            },
          ]}
        >
          <Text
            style={[
              styles.chipText,
              { color: maxPrice === 400 ? '#FFFFFF' : colors.textSecondary },
            ]}
          >
            ≤ ₹400
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => setOnlyAvailable((v) => !v)}
          style={[
            styles.chip,
            {
              backgroundColor: onlyAvailable ? Colors.success : colors.surface,
              borderColor: onlyAvailable ? Colors.success : colors.border,
            },
          ]}
        >
          <Text
            style={[
              styles.chipText,
              { color: onlyAvailable ? '#FFFFFF' : colors.textSecondary },
            ]}
          >
            Available
          </Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={filtered}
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
            icon={<Star size={28} color={Colors.primary} />}
            title="No providers match filters"
            subtitle="Try resetting the rating, price, or availability filters."
            actionLabel="Show All"
            onAction={() => {
              setMinRating(0);
              setMaxPrice(0);
              setOnlyAvailable(false);
            }}
          />
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 12,
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 20,
    fontWeight: '800',
  },
  subtitle: {
    fontSize: 12,
    marginTop: 1,
  },
  catBadge: {
    width: 42,
    height: 42,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  filterBar: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    paddingHorizontal: 16,
    paddingBottom: 12,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 999,
    borderWidth: 1,
  },
  chipText: {
    fontSize: 12,
    fontWeight: '600',
  },
  list: {
    paddingHorizontal: 16,
    paddingBottom: 24,
    gap: 10,
  },
});

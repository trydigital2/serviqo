import React, { useMemo, useState } from 'react';
import {
  FlatList,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  ChevronDown,
  MapPin,
  Search,
  Sparkles,
  Sun,
  Moon,
  ArrowRight,
} from 'lucide-react-native';
import { Brand, Colors, Shadows } from '../../constants/theme';
import { useApp } from '../../contexts/AppContext';
import { getGreeting, formatINR } from '../../utils/format';
import { CategoryIcon } from '../../components/CategoryIcon';
import { DemoBanner } from '../../components/DemoBanner';
import { LocationModal } from '../../components/LocationModal';
import { ProviderCard } from '../../components/ProviderCard';

export default function CustomerHomeScreen() {
  const router = useRouter();
  const {
    colors,
    isDark,
    setThemeMode,
    preferences,
    updatePreferences,
    customerProfile,
    categories,
    promoBanners,
    providers,
  } = useApp();

  const [locationModalVisible, setLocationModalVisible] = useState(false);

  const popularProviders = useMemo(
    () => [...providers].sort((a, b) => b.rating * b.totalReviews - a.rating * a.totalReviews).slice(0, 6),
    [providers]
  );

  const nearbyProviders = useMemo(() => {
    const areaKey =
      preferences.selectedLocation === 'All Moga Areas'
        ? ''
        : preferences.selectedLocation.split(',')[0].toLowerCase();
    const filtered = areaKey
      ? providers.filter((p) => p.location.toLowerCase().includes(areaKey))
      : providers;
    const base = filtered.length >= 2 ? filtered : providers;
    return [...base].sort((a, b) => a.distance - b.distance).slice(0, 5);
  }, [providers, preferences.selectedLocation]);

  const recommendedServices = useMemo(() => {
    return providers
      .slice(0, 6)
      .map((p) => ({
        provider: p,
        service: p.services.find((s) => s.isPopular) ?? p.services[0],
      }))
      .filter((item) => Boolean(item.service));
  }, [providers]);

  const firstName = customerProfile.name.split(' ')[0] || 'Friend';

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]} edges={['top']}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Header */}
        <View style={styles.header}>
          <View style={{ flex: 1 }}>
            <View style={styles.brandRow}>
              <Text style={[styles.brandName, { color: Colors.primary }]}>{Brand.name}</Text>
              <View style={[styles.sampleChip, { backgroundColor: isDark ? '#1E293B' : Colors.primaryLight }]}>
                <Text style={[styles.sampleChipText, { color: Colors.primary }]}>DEMO</Text>
              </View>
            </View>
            <Text style={[styles.greeting, { color: colors.text }]}>
              {getGreeting()}, {firstName}
            </Text>
            <TouchableOpacity
              activeOpacity={0.7}
              onPress={() => setLocationModalVisible(true)}
              style={styles.locationBtn}
            >
              <MapPin size={14} color={Colors.primary} />
              <Text style={[styles.locationText, { color: colors.textSecondary }]} numberOfLines={1}>
                {preferences.selectedLocation}
              </Text>
              <ChevronDown size={14} color={colors.textMuted} />
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            onPress={() => setThemeMode(isDark ? 'light' : 'dark')}
            style={[
              styles.themeBtn,
              { backgroundColor: colors.surface, borderColor: colors.border },
            ]}
          >
            {isDark ? (
              <Sun size={18} color="#F59E0B" />
            ) : (
              <Moon size={18} color={colors.textSecondary} />
            )}
          </TouchableOpacity>
        </View>

        <DemoBanner compact allowDismiss />

        {/* Search Bar */}
        <TouchableOpacity
          activeOpacity={0.85}
          onPress={() => router.push('/(customer)/explore')}
          style={[
            styles.searchBar,
            { backgroundColor: colors.surface, borderColor: colors.border },
            !isDark && Shadows.sm,
          ]}
        >
          <Search size={18} color={Colors.primary} />
          <Text style={[styles.searchPlaceholder, { color: colors.textMuted }]}>
            Search electricians, plumbers, AC repair...
          </Text>
        </TouchableOpacity>

        {/* Promo Banners */}
        <FlatList
          data={promoBanners}
          horizontal
          showsHorizontalScrollIndicator={false}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ gap: 12 }}
          renderItem={({ item }) => (
            <TouchableOpacity
              activeOpacity={0.9}
              onPress={() =>
                router.push({
                  pathname: '/category/[slug]',
                  params: { slug: item.categorySlug },
                })
              }
              style={[
                styles.banner,
                { backgroundColor: item.gradientStart },
                !isDark && Shadows.md,
              ]}
            >
              <View style={styles.bannerTop}>
                <View style={styles.bannerBadge}>
                  <Sparkles size={11} color="#FFFFFF" />
                  <Text style={styles.bannerBadgeText}>{item.badge}</Text>
                </View>
                <Text style={styles.bannerCode}>CODE: {item.code}</Text>
              </View>
              <Text style={styles.bannerTitle}>{item.title}</Text>
              <Text style={styles.bannerSubtitle} numberOfLines={2}>
                {item.subtitle}
              </Text>
              <View style={styles.bannerCta}>
                <Text style={styles.bannerCtaText}>{item.ctaLabel}</Text>
                <ArrowRight size={14} color={item.gradientStart} />
              </View>
            </TouchableOpacity>
          )}
        />

        {/* Categories */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Service Categories</Text>
            <TouchableOpacity onPress={() => router.push('/(customer)/explore')}>
              <Text style={[styles.seeAll, { color: Colors.primary }]}>See all</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.categoryGrid}>
            {categories.map((cat) => (
              <TouchableOpacity
                key={cat.id}
                activeOpacity={0.8}
                onPress={() =>
                  router.push({
                    pathname: '/category/[slug]',
                    params: { slug: cat.slug },
                  })
                }
                style={[
                  styles.categoryItem,
                  { backgroundColor: colors.card, borderColor: colors.border },
                ]}
              >
                <View
                  style={[
                    styles.catIconWrap,
                    { backgroundColor: isDark ? cat.bgDark : cat.bgLight },
                  ]}
                >
                  <CategoryIcon name={cat.iconName} size={20} color={cat.color} />
                </View>
                <Text
                  style={[styles.catName, { color: colors.text }]}
                  numberOfLines={1}
                >
                  {cat.shortName}
                </Text>
                <Text style={[styles.catPrice, { color: colors.textMuted }]}>
                  {formatINR(cat.startingPrice)}+
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Popular Professionals */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Popular Professionals</Text>
            <TouchableOpacity onPress={() => router.push('/(customer)/explore')}>
              <Text style={[styles.seeAll, { color: Colors.primary }]}>Explore</Text>
            </TouchableOpacity>
          </View>

          <FlatList
            data={popularProviders}
            horizontal
            showsHorizontalScrollIndicator={false}
            keyExtractor={(item) => item.id}
            contentContainerStyle={{ gap: 12 }}
            renderItem={({ item }) => (
              <ProviderCard
                provider={item}
                compact
                onPress={() =>
                  router.push({
                    pathname: '/provider/[id]',
                    params: { id: item.id },
                  })
                }
              />
            )}
          />
        </View>

        {/* Recommended Services */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Recommended Services</Text>
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ gap: 10 }}
          >
            {recommendedServices.map(({ provider, service }) => (
              <TouchableOpacity
                key={`${provider.id}-${service.id}`}
                activeOpacity={0.85}
                onPress={() =>
                  router.push({
                    pathname: '/booking/new',
                    params: { providerId: provider.id, serviceId: service.id },
                  })
                }
                style={[
                  styles.recCard,
                  { backgroundColor: colors.card, borderColor: colors.border },
                ]}
              >
                <Text style={[styles.recCat, { color: Colors.primary }]}>
                  {provider.categoryName}
                </Text>
                <Text style={[styles.recTitle, { color: colors.text }]} numberOfLines={2}>
                  {service.name}
                </Text>
                <Text style={[styles.recProvider, { color: colors.textMuted }]} numberOfLines={1}>
                  by {provider.name}
                </Text>
                <View style={styles.recFooter}>
                  <Text style={[styles.recPrice, { color: colors.text }]}>
                    {formatINR(service.price)}
                  </Text>
                  <Text style={[styles.recBook, { color: Colors.primary }]}>Book →</Text>
                </View>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Nearby Professionals */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <View>
              <Text style={[styles.sectionTitle, { color: colors.text }]}>Nearby Professionals</Text>
              <Text style={[styles.sectionSub, { color: colors.textMuted }]}>
                Sample pros near {preferences.selectedLocation}
              </Text>
            </View>
          </View>

          <View style={{ gap: 10 }}>
            {nearbyProviders.map((provider) => (
              <ProviderCard
                key={provider.id}
                provider={provider}
                onPress={() =>
                  router.push({
                    pathname: '/provider/[id]',
                    params: { id: provider.id },
                  })
                }
              />
            ))}
          </View>
        </View>
      </ScrollView>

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
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 28,
    gap: 16,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  brandName: {
    fontSize: 13,
    fontWeight: '900',
    letterSpacing: 1.4,
  },
  sampleChip: {
    paddingHorizontal: 6,
    paddingVertical: 1,
    borderRadius: 6,
  },
  sampleChipText: {
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 0.6,
  },
  greeting: {
    fontSize: 22,
    fontWeight: '800',
    marginTop: 2,
  },
  locationBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 2,
  },
  locationText: {
    fontSize: 13,
    fontWeight: '600',
  },
  themeBtn: {
    width: 42,
    height: 42,
    borderRadius: 21,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 14,
    paddingVertical: 13,
    borderRadius: 16,
    borderWidth: 1,
  },
  searchPlaceholder: {
    fontSize: 14,
    fontWeight: '500',
  },
  banner: {
    width: 286,
    borderRadius: 20,
    padding: 16,
    gap: 8,
  },
  bannerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  bannerBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 999,
  },
  bannerBadgeText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  bannerCode: {
    color: 'rgba(255,255,255,0.9)',
    fontSize: 11,
    fontWeight: '700',
  },
  bannerTitle: {
    color: '#FFFFFF',
    fontSize: 19,
    fontWeight: '800',
  },
  bannerSubtitle: {
    color: 'rgba(255,255,255,0.9)',
    fontSize: 12,
    lineHeight: 17,
  },
  bannerCta: {
    marginTop: 4,
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 10,
  },
  bannerCtaText: {
    color: '#172033',
    fontSize: 12,
    fontWeight: '700',
  },
  section: {
    gap: 10,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '800',
  },
  sectionSub: {
    fontSize: 12,
    marginTop: 1,
  },
  seeAll: {
    fontSize: 13,
    fontWeight: '700',
  },
  categoryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  categoryItem: {
    width: '31%',
    flexGrow: 1,
    minWidth: 96,
    borderRadius: 16,
    borderWidth: 1,
    paddingVertical: 12,
    paddingHorizontal: 8,
    alignItems: 'center',
    gap: 6,
  },
  catIconWrap: {
    width: 42,
    height: 42,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  catName: {
    fontSize: 12,
    fontWeight: '700',
    textAlign: 'center',
  },
  catPrice: {
    fontSize: 11,
    fontWeight: '500',
  },
  recCard: {
    width: 175,
    borderRadius: 16,
    borderWidth: 1,
    padding: 12,
    gap: 5,
  },
  recCat: {
    fontSize: 11,
    fontWeight: '700',
  },
  recTitle: {
    fontSize: 14,
    fontWeight: '700',
    minHeight: 36,
  },
  recProvider: {
    fontSize: 11,
  },
  recFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 4,
  },
  recPrice: {
    fontSize: 15,
    fontWeight: '800',
  },
  recBook: {
    fontSize: 12,
    fontWeight: '700',
  },
});

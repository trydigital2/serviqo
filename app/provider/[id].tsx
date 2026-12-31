import React, { useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  ArrowLeft,
  BadgeCheck,
  Briefcase,
  Clock,
  Heart,
  MapPin,
  Star,
} from 'lucide-react-native';
import { Colors, Shadows } from '../../constants/theme';
import { useApp } from '../../contexts/AppContext';
import { formatDistance, formatINR } from '../../utils/format';
import { SmartImage } from '../../components/SmartImage';
import { DemoBanner } from '../../components/DemoBanner';
import { EmptyState } from '../../components/EmptyState';

export default function ProviderDetailsScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { colors, isDark, providers, isFavorite, toggleFavorite } = useApp();

  const provider = providers.find((p) => p.id === id);
  const [selectedServiceId, setSelectedServiceId] = useState<string>(
    provider?.services[0]?.id ?? ''
  );

  if (!provider) {
    return (
      <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]}>
        <EmptyState
          icon={<Briefcase size={28} color={Colors.primary} />}
          title="Provider not found"
          subtitle="This sample profile could not be loaded."
          actionLabel="Go Back"
          onAction={() => router.back()}
        />
      </SafeAreaView>
    );
  }

  const fav = isFavorite(provider.id);
  const activeService =
    provider.services.find((s) => s.id === selectedServiceId) ?? provider.services[0];

  return (
    <View style={[styles.safe, { backgroundColor: colors.background }]}>
      <SafeAreaView edges={['top']} style={{ backgroundColor: colors.surface }}>
        <View style={styles.topBar}>
          <TouchableOpacity
            onPress={() => router.back()}
            style={[styles.iconBtn, { backgroundColor: colors.inputBg }]}
          >
            <ArrowLeft size={20} color={colors.text} />
          </TouchableOpacity>
          <Text style={[styles.topBarTitle, { color: colors.text }]} numberOfLines={1}>
            Professional Details
          </Text>
          <TouchableOpacity
            onPress={() => toggleFavorite(provider.id)}
            style={[styles.iconBtn, { backgroundColor: colors.inputBg }]}
          >
            <Heart
              size={20}
              color={fav ? Colors.danger : colors.text}
              fill={fav ? Colors.danger : 'transparent'}
            />
          </TouchableOpacity>
        </View>
      </SafeAreaView>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 110 + insets.bottom }}
      >
        {/* Profile Hero */}
        <View
          style={[
            styles.heroCard,
            { backgroundColor: colors.surface, borderBottomColor: colors.border },
          ]}
        >
          <View style={styles.heroTop}>
            <SmartImage
              uri={provider.profileImage}
              name={provider.name}
              style={styles.heroAvatar}
              borderRadius={20}
              fontSize={24}
            />
            <View style={{ flex: 1, gap: 4 }}>
              <View style={styles.nameRow}>
                <Text style={[styles.name, { color: colors.text }]} numberOfLines={2}>
                  {provider.name}
                </Text>
                {provider.verified && <BadgeCheck size={18} color={Colors.primary} />}
              </View>
              <Text style={[styles.catLabel, { color: Colors.primary }]}>
                {provider.categoryName}
              </Text>
              <View style={styles.locRow}>
                <MapPin size={13} color={colors.textMuted} />
                <Text style={[styles.locText, { color: colors.textMuted }]}>
                  {provider.location} ({formatDistance(provider.distance)})
                </Text>
              </View>
              <View style={styles.statusRow}>
                <View
                  style={[
                    styles.statusPill,
                    {
                      backgroundColor: provider.available
                        ? isDark
                          ? '#052E16'
                          : Colors.successLight
                        : colors.inputBg,
                    },
                  ]}
                >
                  <Text
                    style={[
                      styles.statusText,
                      { color: provider.available ? Colors.success : colors.textMuted },
                    ]}
                  >
                    {provider.available ? 'Available Today' : 'Currently Busy'}
                  </Text>
                </View>
                {provider.verified && (
                  <Text style={[styles.demoBadgeText, { color: colors.textMuted }]}>
                    Sample Verified
                  </Text>
                )}
              </View>
            </View>
          </View>

          <View style={styles.statsGrid}>
            <View style={[styles.statBox, { backgroundColor: colors.inputBg }]}>
              <View style={styles.statValRow}>
                <Star size={14} color="#F59E0B" fill="#F59E0B" />
                <Text style={[styles.statValue, { color: colors.text }]}>
                  {provider.rating.toFixed(1)}
                </Text>
              </View>
              <Text style={[styles.statLabel, { color: colors.textMuted }]}>
                {provider.totalReviews} reviews
              </Text>
            </View>
            <View style={[styles.statBox, { backgroundColor: colors.inputBg }]}>
              <Text style={[styles.statValue, { color: colors.text }]}>
                {provider.experience} yrs
              </Text>
              <Text style={[styles.statLabel, { color: colors.textMuted }]}>Experience</Text>
            </View>
            <View style={[styles.statBox, { backgroundColor: colors.inputBg }]}>
              <Text style={[styles.statValue, { color: colors.text }]}>
                {provider.completedJobs}
              </Text>
              <Text style={[styles.statLabel, { color: colors.textMuted }]}>Sample Jobs</Text>
            </View>
          </View>
        </View>

        <View style={styles.body}>
          <DemoBanner compact />

          {/* About */}
          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>About</Text>
            <Text style={[styles.description, { color: colors.textSecondary }]}>
              {provider.description}
            </Text>
            <View style={styles.metaLine}>
              <Clock size={14} color={colors.textMuted} />
              <Text style={[styles.metaLineText, { color: colors.textMuted }]}>
                Typical response: {provider.responseTime} • Languages: {provider.languages.join(', ')}
              </Text>
            </View>
          </View>

          {/* Services */}
          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>
              Services & Pricing
            </Text>
            <View style={{ gap: 10 }}>
              {provider.services.map((srv) => {
                const selected = activeService?.id === srv.id;
                return (
                  <TouchableOpacity
                    key={srv.id}
                    activeOpacity={0.8}
                    onPress={() => setSelectedServiceId(srv.id)}
                    style={[
                      styles.serviceCard,
                      {
                        backgroundColor: colors.card,
                        borderColor: selected ? Colors.primary : colors.border,
                        borderWidth: selected ? 1.8 : 1,
                      },
                    ]}
                  >
                    <View style={{ flex: 1, gap: 3 }}>
                      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                        <Text style={[styles.serviceName, { color: colors.text }]}>
                          {srv.name}
                        </Text>
                        {srv.isPopular && (
                          <View style={[styles.popTag, { backgroundColor: Colors.primaryLight }]}>
                            <Text style={styles.popTagText}>Popular</Text>
                          </View>
                        )}
                      </View>
                      <Text style={[styles.serviceDesc, { color: colors.textMuted }]}>
                        {srv.description}
                      </Text>
                      <Text style={[styles.serviceDur, { color: colors.textSecondary }]}>
                        Est. {srv.durationMinutes} mins
                      </Text>
                    </View>
                    <Text style={[styles.servicePrice, { color: Colors.primary }]}>
                      {formatINR(srv.price)}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>

          {/* Portfolio */}
          {provider.portfolioImages.length > 0 && (
            <View style={styles.section}>
              <Text style={[styles.sectionTitle, { color: colors.text }]}>
                Sample Work Gallery
              </Text>
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={{ gap: 10 }}
              >
                {provider.portfolioImages.map((img, i) => (
                  <SmartImage
                    key={`${provider.id}-img-${i}`}
                    uri={img}
                    name={provider.categoryName}
                    style={styles.portfolioImg}
                    borderRadius={16}
                  />
                ))}
              </ScrollView>
            </View>
          )}

          {/* Reviews */}
          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>
              Sample Reviews ({provider.reviews.length})
            </Text>
            {provider.reviews.length === 0 ? (
              <Text style={[styles.emptyRev, { color: colors.textMuted }]}>
                No sample reviews written yet for this demo profile.
              </Text>
            ) : (
              <View style={{ gap: 10 }}>
                {provider.reviews.map((rev) => (
                  <View
                    key={rev.id}
                    style={[
                      styles.reviewCard,
                      { backgroundColor: colors.card, borderColor: colors.border },
                    ]}
                  >
                    <View style={styles.revHeader}>
                      <View>
                        <Text style={[styles.revName, { color: colors.text }]}>
                          {rev.customerName}
                        </Text>
                        <Text style={[styles.revArea, { color: colors.textMuted }]}>
                          {rev.customerArea} • {rev.serviceName}
                        </Text>
                      </View>
                      <View style={styles.revRating}>
                        <Star size={12} color="#F59E0B" fill="#F59E0B" />
                        <Text style={[styles.revRatingText, { color: colors.text }]}>
                          {rev.rating.toFixed(1)}
                        </Text>
                      </View>
                    </View>
                    <Text style={[styles.revComment, { color: colors.textSecondary }]}>
                      {rev.comment}
                    </Text>
                  </View>
                ))}
              </View>
            )}
          </View>
        </View>
      </ScrollView>

      {/* Bottom CTA Bar */}
      <View
        style={[
          styles.ctaBar,
          {
            backgroundColor: colors.surface,
            borderTopColor: colors.border,
            paddingBottom: Math.max(insets.bottom, 14),
          },
          !isDark && Shadows.md,
        ]}
      >
        <View>
          <Text style={[styles.ctaLabel, { color: colors.textMuted }]}>
            {activeService ? activeService.name : 'Starting price'}
          </Text>
          <Text style={[styles.ctaPrice, { color: colors.text }]}>
            {formatINR(activeService?.price ?? provider.startingPrice)}
          </Text>
        </View>

        <TouchableOpacity
          activeOpacity={0.88}
          onPress={() =>
            router.push({
              pathname: '/booking/new',
              params: {
                providerId: provider.id,
                serviceId: activeService?.id ?? '',
              },
            })
          }
          style={[styles.bookBtn, { backgroundColor: Colors.primary }]}
        >
          <Text style={styles.bookBtnText}>Book Now</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 10,
    gap: 12,
  },
  topBarTitle: {
    fontSize: 16,
    fontWeight: '700',
    flex: 1,
    textAlign: 'center',
  },
  iconBtn: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroCard: {
    paddingHorizontal: 16,
    paddingTop: 6,
    paddingBottom: 16,
    borderBottomWidth: 1,
    gap: 14,
  },
  heroTop: {
    flexDirection: 'row',
    gap: 14,
    alignItems: 'center',
  },
  heroAvatar: {
    width: 84,
    height: 92,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  name: {
    fontSize: 19,
    fontWeight: '800',
    flexShrink: 1,
  },
  catLabel: {
    fontSize: 13,
    fontWeight: '700',
  },
  locRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  locText: {
    fontSize: 12,
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 2,
  },
  statusPill: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 999,
  },
  statusText: {
    fontSize: 11,
    fontWeight: '700',
  },
  demoBadgeText: {
    fontSize: 11,
    fontWeight: '500',
  },
  statsGrid: {
    flexDirection: 'row',
    gap: 10,
  },
  statBox: {
    flex: 1,
    borderRadius: 14,
    paddingVertical: 10,
    alignItems: 'center',
    gap: 2,
  },
  statValRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  statValue: {
    fontSize: 16,
    fontWeight: '800',
  },
  statLabel: {
    fontSize: 11,
    fontWeight: '500',
  },
  body: {
    padding: 16,
    gap: 18,
  },
  section: {
    gap: 10,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '800',
  },
  description: {
    fontSize: 14,
    lineHeight: 21,
  },
  metaLine: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  metaLineText: {
    fontSize: 12,
    flex: 1,
  },
  serviceCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
    padding: 14,
    borderRadius: 16,
  },
  serviceName: {
    fontSize: 15,
    fontWeight: '700',
  },
  popTag: {
    paddingHorizontal: 6,
    paddingVertical: 1,
    borderRadius: 6,
  },
  popTagText: {
    color: Colors.primary,
    fontSize: 10,
    fontWeight: '700',
  },
  serviceDesc: {
    fontSize: 12,
    lineHeight: 17,
  },
  serviceDur: {
    fontSize: 11,
    fontWeight: '600',
  },
  servicePrice: {
    fontSize: 16,
    fontWeight: '800',
  },
  portfolioImg: {
    width: 210,
    height: 136,
  },
  emptyRev: {
    fontSize: 13,
    fontStyle: 'italic',
  },
  reviewCard: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 14,
    gap: 6,
  },
  revHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: 8,
  },
  revName: {
    fontSize: 14,
    fontWeight: '700',
  },
  revArea: {
    fontSize: 11,
    marginTop: 1,
  },
  revRating: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  revRatingText: {
    fontSize: 12,
    fontWeight: '700',
  },
  revComment: {
    fontSize: 13,
    lineHeight: 19,
  },
  ctaBar: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    borderTopWidth: 1,
    paddingHorizontal: 16,
    paddingTop: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 14,
  },
  ctaLabel: {
    fontSize: 11,
    fontWeight: '600',
    maxWidth: 170,
  },
  ctaPrice: {
    fontSize: 20,
    fontWeight: '800',
  },
  bookBtn: {
    paddingHorizontal: 28,
    paddingVertical: 14,
    borderRadius: 14,
  },
  bookBtnText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '800',
  },
});

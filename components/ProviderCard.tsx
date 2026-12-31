import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { BadgeCheck, Heart, MapPin, Star } from 'lucide-react-native';
import { Colors, Shadows } from '../constants/theme';
import { useApp } from '../contexts/AppContext';
import { ServiceProvider } from '../types';
import { formatDistance, formatINR } from '../utils/format';
import { SmartImage } from './SmartImage';

interface ProviderCardProps {
  provider: ServiceProvider;
  onPress: () => void;
  compact?: boolean;
}

export function ProviderCard({ provider, onPress, compact = false }: ProviderCardProps) {
  const { colors, isDark, isFavorite, toggleFavorite } = useApp();
  const fav = isFavorite(provider.id);

  if (compact) {
    return (
      <TouchableOpacity
        activeOpacity={0.85}
        onPress={onPress}
        style={[
          styles.compactCard,
          {
            backgroundColor: colors.card,
            borderColor: colors.border,
          },
          !isDark && Shadows.sm,
        ]}
      >
        <View style={styles.compactTop}>
          <SmartImage
            uri={provider.profileImage}
            name={provider.name}
            style={styles.compactAvatar}
            borderRadius={14}
          />
          <TouchableOpacity
            onPress={() => toggleFavorite(provider.id)}
            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
            style={[
              styles.heartBtn,
              { backgroundColor: isDark ? '#1E293B' : '#F8FAFC' },
            ]}
          >
            <Heart
              size={15}
              color={fav ? Colors.danger : colors.textMuted}
              fill={fav ? Colors.danger : 'transparent'}
            />
          </TouchableOpacity>
        </View>

        <View style={styles.nameRow}>
          <Text style={[styles.compactName, { color: colors.text }]} numberOfLines={1}>
            {provider.name}
          </Text>
          {provider.verified && <BadgeCheck size={14} color={Colors.primary} />}
        </View>
        <Text style={[styles.compactCat, { color: colors.textMuted }]} numberOfLines={1}>
          {provider.categoryName} • {provider.experience} yrs exp
        </Text>

        <View style={styles.compactFooter}>
          <View style={styles.ratingBadge}>
            <Star size={12} color="#F59E0B" fill="#F59E0B" />
            <Text style={[styles.ratingText, { color: colors.text }]}>{provider.rating.toFixed(1)}</Text>
            <Text style={[styles.reviewCount, { color: colors.textMuted }]}>({provider.totalReviews})</Text>
          </View>
          <Text style={[styles.price, { color: Colors.primary }]}>
            {formatINR(provider.startingPrice)}
          </Text>
        </View>
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity
      activeOpacity={0.85}
      onPress={onPress}
      style={[
        styles.card,
        {
          backgroundColor: colors.card,
          borderColor: colors.border,
        },
        !isDark && Shadows.sm,
      ]}
    >
      <SmartImage
        uri={provider.profileImage}
        name={provider.name}
        style={styles.avatar}
        borderRadius={16}
      />

      <View style={styles.info}>
        <View style={styles.headerRow}>
          <View style={styles.titleWrap}>
            <View style={styles.nameRow}>
              <Text style={[styles.name, { color: colors.text }]} numberOfLines={1}>
                {provider.name}
              </Text>
              {provider.verified && <BadgeCheck size={16} color={Colors.primary} />}
            </View>
            <Text style={[styles.category, { color: colors.textSecondary }]} numberOfLines={1}>
              {provider.categoryName} • {provider.experience} yrs • {provider.completedJobs} jobs
            </Text>
          </View>

          <TouchableOpacity
            onPress={() => toggleFavorite(provider.id)}
            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
            style={[
              styles.heartBtn,
              { backgroundColor: isDark ? '#1E293B' : '#F8FAFC' },
            ]}
          >
            <Heart
              size={17}
              color={fav ? Colors.danger : colors.textMuted}
              fill={fav ? Colors.danger : 'transparent'}
            />
          </TouchableOpacity>
        </View>

        <View style={styles.locationRow}>
          <MapPin size={12} color={colors.textMuted} />
          <Text style={[styles.locationText, { color: colors.textMuted }]} numberOfLines={1}>
            {provider.location} • {formatDistance(provider.distance)}
          </Text>
        </View>

        <View style={styles.bottomRow}>
          <View style={styles.badges}>
            <View style={styles.ratingBadge}>
              <Star size={13} color="#F59E0B" fill="#F59E0B" />
              <Text style={[styles.ratingText, { color: colors.text }]}>
                {provider.rating.toFixed(1)}
              </Text>
              <Text style={[styles.reviewCount, { color: colors.textMuted }]}>
                ({provider.totalReviews})
              </Text>
            </View>

            <View
              style={[
                styles.availPill,
                {
                  backgroundColor: provider.available
                    ? isDark
                      ? '#052E16'
                      : Colors.successLight
                    : isDark
                    ? '#1E293B'
                    : '#F1F5F9',
                },
              ]}
            >
              <Text
                style={[
                  styles.availText,
                  { color: provider.available ? Colors.success : colors.textMuted },
                ]}
              >
                {provider.available ? 'Available' : 'Busy'}
              </Text>
            </View>
          </View>

          <View style={styles.priceWrap}>
            <Text style={[styles.fromLabel, { color: colors.textMuted }]}>Starts</Text>
            <Text style={[styles.price, { color: Colors.primary }]}>
              {formatINR(provider.startingPrice)}
            </Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    padding: 12,
    borderRadius: 18,
    borderWidth: 1,
    gap: 12,
    alignItems: 'center',
  },
  avatar: {
    width: 78,
    height: 86,
  },
  info: {
    flex: 1,
    gap: 5,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: 8,
  },
  titleWrap: {
    flex: 1,
    gap: 2,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  name: {
    fontSize: 15,
    fontWeight: '700',
    flexShrink: 1,
  },
  category: {
    fontSize: 12,
    fontWeight: '500',
  },
  heartBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  locationText: {
    fontSize: 12,
    flex: 1,
  },
  bottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 2,
  },
  badges: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  ratingBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  ratingText: {
    fontSize: 12,
    fontWeight: '700',
  },
  reviewCount: {
    fontSize: 11,
  },
  availPill: {
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: 999,
  },
  availText: {
    fontSize: 11,
    fontWeight: '600',
  },
  priceWrap: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 3,
  },
  fromLabel: {
    fontSize: 11,
  },
  price: {
    fontSize: 15,
    fontWeight: '800',
  },
  compactCard: {
    width: 196,
    padding: 12,
    borderRadius: 18,
    borderWidth: 1,
    gap: 6,
  },
  compactTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  compactAvatar: {
    width: 56,
    height: 56,
  },
  compactName: {
    fontSize: 14,
    fontWeight: '700',
    flexShrink: 1,
  },
  compactCat: {
    fontSize: 12,
  },
  compactFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 2,
  },
});

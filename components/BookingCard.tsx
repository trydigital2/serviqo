import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Calendar, Clock, MapPin } from 'lucide-react-native';
import { Colors, Shadows } from '../constants/theme';
import { useTheme } from '../hooks/useTheme';
import { Booking } from '../types';
import { formatDateLabel, formatINR } from '../utils/format';
import { SmartImage } from './SmartImage';
import { StatusBadge } from './StatusBadge';

interface BookingCardProps {
  booking: Booking;
  onPress: () => void;
  perspective?: 'customer' | 'provider';
  footer?: React.ReactNode;
}

export function BookingCard({
  booking,
  onPress,
  perspective = 'customer',
  footer,
}: BookingCardProps) {
  const { colors, isDark } = useTheme();

  return (
    <TouchableOpacity
      activeOpacity={0.85}
      onPress={onPress}
      style={[
        styles.card,
        { backgroundColor: colors.card, borderColor: colors.border },
        !isDark && Shadows.sm,
      ]}
    >
      <View style={styles.topRow}>
        <SmartImage
          uri={booking.providerImage}
          name={perspective === 'customer' ? booking.providerName : booking.customerName}
          style={styles.avatar}
          borderRadius={12}
        />
        <View style={styles.meta}>
          <View style={styles.titleRow}>
            <Text style={[styles.serviceName, { color: colors.text }]} numberOfLines={1}>
              {booking.serviceName}
            </Text>
            <StatusBadge status={booking.status} />
          </View>
          <Text style={[styles.subtitle, { color: colors.textSecondary }]} numberOfLines={1}>
            {perspective === 'customer'
              ? `${booking.providerName} • ${booking.providerCategory}`
              : `Customer: ${booking.customerName} • ${booking.customerPhone}`}
          </Text>
          <Text style={[styles.idText, { color: colors.textMuted }]}>
            Sample ID: {booking.id.toUpperCase()}
          </Text>
        </View>
      </View>

      <View style={[styles.divider, { backgroundColor: colors.borderSubtle }]} />

      <View style={styles.detailsRow}>
        <View style={styles.infoChip}>
          <Calendar size={13} color={colors.textMuted} />
          <Text style={[styles.infoText, { color: colors.textSecondary }]}>
            {formatDateLabel(booking.date)}
          </Text>
        </View>
        <View style={styles.infoChip}>
          <Clock size={13} color={colors.textMuted} />
          <Text style={[styles.infoText, { color: colors.textSecondary }]}>
            {booking.timeSlot}
          </Text>
        </View>
      </View>

      <View style={styles.bottomRow}>
        <View style={[styles.infoChip, { flex: 1 }]}>
          <MapPin size={13} color={colors.textMuted} />
          <Text
            style={[styles.infoText, { color: colors.textMuted, flex: 1 }]}
            numberOfLines={1}
          >
            {booking.address.area}
          </Text>
        </View>
        <Text style={[styles.price, { color: Colors.primary }]}>
          {formatINR(booking.totalPrice)}
        </Text>
      </View>

      {footer ? <View style={styles.footer}>{footer}</View> : null}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 18,
    borderWidth: 1,
    padding: 14,
    gap: 10,
  },
  topRow: {
    flexDirection: 'row',
    gap: 12,
    alignItems: 'center',
  },
  avatar: {
    width: 52,
    height: 52,
  },
  meta: {
    flex: 1,
    gap: 2,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  serviceName: {
    fontSize: 15,
    fontWeight: '700',
    flex: 1,
  },
  subtitle: {
    fontSize: 12,
    fontWeight: '500',
  },
  idText: {
    fontSize: 11,
  },
  divider: {
    height: 1,
  },
  detailsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  infoChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  infoText: {
    fontSize: 12,
    fontWeight: '500',
  },
  bottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  price: {
    fontSize: 16,
    fontWeight: '800',
  },
  footer: {
    marginTop: 2,
  },
});

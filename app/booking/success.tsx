import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Calendar, CheckCircle2, Clock, MapPin } from 'lucide-react-native';
import { Colors } from '../../constants/theme';
import { useApp } from '../../contexts/AppContext';
import { formatDateLabel, formatINR } from '../../utils/format';

export default function BookingSuccessScreen() {
  const router = useRouter();
  const { bookingId } = useLocalSearchParams<{ bookingId: string }>();
  const { colors, isDark, bookings } = useApp();

  const booking = bookings.find((b) => b.id === bookingId);

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]}>
      <View style={styles.container}>
        <View
          style={[
            styles.iconCircle,
            { backgroundColor: isDark ? '#052E16' : Colors.successLight },
          ]}
        >
          <CheckCircle2 size={54} color={Colors.success} />
        </View>

        <Text style={[styles.title, { color: colors.text }]}>Booking Confirmed!</Text>
        <Text style={[styles.subtitle, { color: colors.textMuted }]}>
          Your sample demo booking has been saved locally to AsyncStorage.
        </Text>

        {booking && (
          <View
            style={[
              styles.card,
              { backgroundColor: colors.card, borderColor: colors.border },
            ]}
          >
            <Text style={[styles.service, { color: colors.text }]}>{booking.serviceName}</Text>
            <Text style={[styles.provider, { color: Colors.primary }]}>
              {booking.providerName} • {booking.providerCategory}
            </Text>

            <View style={[styles.divider, { backgroundColor: colors.borderSubtle }]} />

            <View style={styles.row}>
              <Calendar size={15} color={colors.textMuted} />
              <Text style={[styles.rowText, { color: colors.textSecondary }]}>
                {formatDateLabel(booking.date)}
              </Text>
            </View>
            <View style={styles.row}>
              <Clock size={15} color={colors.textMuted} />
              <Text style={[styles.rowText, { color: colors.textSecondary }]}>
                {booking.timeSlot}
              </Text>
            </View>
            <View style={styles.row}>
              <MapPin size={15} color={colors.textMuted} />
              <Text style={[styles.rowText, { color: colors.textSecondary }]} numberOfLines={2}>
                {booking.address.line1}, {booking.address.area}
              </Text>
            </View>

            <View style={[styles.divider, { backgroundColor: colors.borderSubtle }]} />

            <View style={styles.totalRow}>
              <Text style={[styles.totalLabel, { color: colors.textMuted }]}>Estimated Total</Text>
              <Text style={[styles.totalVal, { color: Colors.success }]}>
                {formatINR(booking.totalPrice)}
              </Text>
            </View>
          </View>
        )}

        <View style={styles.actions}>
          <TouchableOpacity
            activeOpacity={0.88}
            onPress={() => router.replace('/(customer)/bookings')}
            style={[styles.primaryBtn, { backgroundColor: Colors.primary }]}
          >
            <Text style={styles.primaryBtnText}>View My Bookings</Text>
          </TouchableOpacity>
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => router.replace('/(customer)')}
            style={[styles.secondaryBtn, { borderColor: colors.border }]}
          >
            <Text style={[styles.secondaryBtnText, { color: colors.text }]}>Back to Home</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  container: {
    flex: 1,
    padding: 24,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 14,
  },
  iconCircle: {
    width: 96,
    height: 96,
    borderRadius: 48,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },
  title: {
    fontSize: 25,
    fontWeight: '800',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 14,
    lineHeight: 20,
    textAlign: 'center',
    maxWidth: 300,
  },
  card: {
    width: '100%',
    borderRadius: 20,
    borderWidth: 1,
    padding: 18,
    gap: 8,
    marginTop: 8,
  },
  service: { fontSize: 17, fontWeight: '800' },
  provider: { fontSize: 13, fontWeight: '700' },
  divider: { height: 1, marginVertical: 4 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  rowText: { fontSize: 13, flex: 1 },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  totalLabel: { fontSize: 13, fontWeight: '600' },
  totalVal: { fontSize: 19, fontWeight: '800' },
  actions: {
    width: '100%',
    gap: 10,
    marginTop: 12,
  },
  primaryBtn: {
    paddingVertical: 15,
    borderRadius: 14,
    alignItems: 'center',
  },
  primaryBtnText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '800',
  },
  secondaryBtn: {
    paddingVertical: 14,
    borderRadius: 14,
    borderWidth: 1,
    alignItems: 'center',
  },
  secondaryBtnText: {
    fontSize: 14,
    fontWeight: '700',
  },
});

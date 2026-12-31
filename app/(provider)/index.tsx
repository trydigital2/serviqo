import React, { useMemo } from 'react';
import {
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  CalendarCheck,
  CheckCircle2,
  Clock,
  Star,
  Wallet,
} from 'lucide-react-native';
import { Colors, Shadows } from '../../constants/theme';
import { useApp } from '../../contexts/AppContext';
import { formatINR } from '../../utils/format';
import { DemoBanner } from '../../components/DemoBanner';
import { BookingCard } from '../../components/BookingCard';

export default function ProviderDashboardScreen() {
  const router = useRouter();
  const {
    colors,
    isDark,
    providerProfile,
    activeProvider,
    providerBookings,
    updateBookingStatus,
    updateProviderAvailability,
  } = useApp();

  const stats = useMemo(() => {
    const total = providerBookings.length;
    const pending = providerBookings.filter((b) => b.status === 'pending').length;
    const completedList = providerBookings.filter((b) => b.status === 'completed');
    const completed = completedList.length;
    const earnings = completedList.reduce((sum, b) => sum + b.totalPrice, 0);
    return { total, pending, completed, earnings };
  }, [providerBookings]);

  const pendingRequests = useMemo(
    () => providerBookings.filter((b) => b.status === 'pending' || b.status === 'accepted').slice(0, 3),
    [providerBookings]
  );

  const isAvailable = providerProfile.availability.isAvailableNow;

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]} edges={['top']}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View style={{ flex: 1 }}>
            <Text style={[styles.brand, { color: Colors.primary }]}>SERVIQO PROVIDER</Text>
            <Text style={[styles.title, { color: colors.text }]} numberOfLines={1}>
              {providerProfile.businessName}
            </Text>
            <Text style={[styles.subtitle, { color: colors.textMuted }]}>
              {providerProfile.categoryName} • {providerProfile.area}
            </Text>
          </View>
        </View>

        <DemoBanner compact />

        {/* Availability Toggle Card */}
        <View
          style={[
            styles.availCard,
            {
              backgroundColor: isAvailable
                ? isDark
                  ? '#052E16'
                  : Colors.successLight
                : colors.card,
              borderColor: isAvailable ? Colors.success : colors.border,
            },
          ]}
        >
          <View style={{ flex: 1 }}>
            <Text style={[styles.availTitle, { color: colors.text }]}>
              {isAvailable ? 'Accepting New Bookings' : 'Currently Offline'}
            </Text>
            <Text style={[styles.availSub, { color: colors.textSecondary }]}>
              {providerProfile.availability.workingDays.join(', ')} •{' '}
              {providerProfile.availability.startTime} – {providerProfile.availability.endTime}
            </Text>
          </View>
          <Switch
            value={isAvailable}
            onValueChange={(val) => updateProviderAvailability({ isAvailableNow: val })}
            trackColor={{ false: '#CBD5E1', true: Colors.success }}
            thumbColor="#FFFFFF"
          />
        </View>

        {/* Stats Grid */}
        <View style={styles.statsGrid}>
          <View
            style={[
              styles.statCard,
              { backgroundColor: colors.card, borderColor: colors.border },
              !isDark && Shadows.sm,
            ]}
          >
            <Wallet size={20} color={Colors.primary} />
            <Text style={[styles.statVal, { color: colors.text }]}>
              {formatINR(stats.earnings)}
            </Text>
            <Text style={[styles.statLabel, { color: colors.textMuted }]}>Demo Earnings</Text>
          </View>

          <View
            style={[
              styles.statCard,
              { backgroundColor: colors.card, borderColor: colors.border },
              !isDark && Shadows.sm,
            ]}
          >
            <CalendarCheck size={20} color={Colors.secondary} />
            <Text style={[styles.statVal, { color: colors.text }]}>{stats.total}</Text>
            <Text style={[styles.statLabel, { color: colors.textMuted }]}>Total Bookings</Text>
          </View>

          <View
            style={[
              styles.statCard,
              { backgroundColor: colors.card, borderColor: colors.border },
              !isDark && Shadows.sm,
            ]}
          >
            <Clock size={20} color={Colors.warning} />
            <Text style={[styles.statVal, { color: colors.text }]}>{stats.pending}</Text>
            <Text style={[styles.statLabel, { color: colors.textMuted }]}>Pending Requests</Text>
          </View>

          <View
            style={[
              styles.statCard,
              { backgroundColor: colors.card, borderColor: colors.border },
              !isDark && Shadows.sm,
            ]}
          >
            <CheckCircle2 size={20} color={Colors.success} />
            <Text style={[styles.statVal, { color: colors.text }]}>{stats.completed}</Text>
            <Text style={[styles.statLabel, { color: colors.textMuted }]}>Completed Jobs</Text>
          </View>
        </View>

        {/* Rating Banner */}
        <View
          style={[
            styles.ratingBanner,
            { backgroundColor: colors.card, borderColor: colors.border },
          ]}
        >
          <View style={styles.ratingLeft}>
            <Star size={22} color="#F59E0B" fill="#F59E0B" />
            <View>
              <Text style={[styles.ratingVal, { color: colors.text }]}>
                {activeProvider?.rating.toFixed(1) ?? '4.9'} Average Rating
              </Text>
              <Text style={[styles.ratingSub, { color: colors.textMuted }]}>
                Based on {activeProvider?.totalReviews ?? 142} sample customer reviews
              </Text>
            </View>
          </View>
          <TouchableOpacity onPress={() => router.push('/(provider)/services')}>
            <Text style={{ color: Colors.primary, fontWeight: '700', fontSize: 13 }}>
              Services →
            </Text>
          </TouchableOpacity>
        </View>

        {/* Incoming Requests */}
        <View style={{ gap: 10 }}>
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Active Requests</Text>
            <TouchableOpacity onPress={() => router.push('/(provider)/bookings')}>
              <Text style={{ color: Colors.primary, fontSize: 13, fontWeight: '700' }}>
                View all
              </Text>
            </TouchableOpacity>
          </View>

          {pendingRequests.length === 0 ? (
            <View
              style={[
                styles.emptyCard,
                { backgroundColor: colors.card, borderColor: colors.border },
              ]}
            >
              <Text style={[styles.emptyText, { color: colors.textMuted }]}>
                No pending or active booking requests right now.
              </Text>
            </View>
          ) : (
            pendingRequests.map((bk) => (
              <BookingCard
                key={bk.id}
                booking={bk}
                perspective="provider"
                onPress={() =>
                  router.push({ pathname: '/booking/[id]', params: { id: bk.id } })
                }
                footer={
                  bk.status === 'pending' ? (
                    <View style={styles.actionRow}>
                      <TouchableOpacity
                        onPress={() => updateBookingStatus(bk.id, 'rejected')}
                        style={[styles.rejectBtn, { borderColor: Colors.danger }]}
                      >
                        <Text style={[styles.rejectText, { color: Colors.danger }]}>Reject</Text>
                      </TouchableOpacity>
                      <TouchableOpacity
                        onPress={() => updateBookingStatus(bk.id, 'accepted')}
                        style={[styles.acceptBtn, { backgroundColor: Colors.primary }]}
                      >
                        <Text style={styles.acceptText}>Accept</Text>
                      </TouchableOpacity>
                    </View>
                  ) : (
                    <TouchableOpacity
                      onPress={() => updateBookingStatus(bk.id, 'completed')}
                      style={[styles.acceptBtn, { backgroundColor: Colors.success }]}
                    >
                      <Text style={styles.acceptText}>Mark Completed</Text>
                    </TouchableOpacity>
                  )
                }
              />
            ))
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  content: {
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 28,
    gap: 14,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  brand: {
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 1.4,
  },
  title: {
    fontSize: 21,
    fontWeight: '800',
    marginTop: 2,
  },
  subtitle: {
    fontSize: 12,
    marginTop: 1,
  },
  availCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 14,
    borderRadius: 18,
    borderWidth: 1,
  },
  availTitle: { fontSize: 15, fontWeight: '800' },
  availSub: { fontSize: 12, marginTop: 2 },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  statCard: {
    width: '48.4%',
    flexGrow: 1,
    borderRadius: 18,
    borderWidth: 1,
    padding: 14,
    gap: 6,
  },
  statVal: { fontSize: 22, fontWeight: '800' },
  statLabel: { fontSize: 12, fontWeight: '600' },
  ratingBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 14,
    borderRadius: 16,
    borderWidth: 1,
  },
  ratingLeft: { flexDirection: 'row', alignItems: 'center', gap: 10, flex: 1 },
  ratingVal: { fontSize: 15, fontWeight: '800' },
  ratingSub: { fontSize: 11, marginTop: 1 },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  sectionTitle: { fontSize: 17, fontWeight: '800' },
  emptyCard: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 20,
    alignItems: 'center',
  },
  emptyText: { fontSize: 13, textAlign: 'center' },
  actionRow: { flexDirection: 'row', gap: 8 },
  rejectBtn: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 10,
    borderWidth: 1,
    alignItems: 'center',
  },
  rejectText: { fontSize: 13, fontWeight: '700' },
  acceptBtn: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 10,
    alignItems: 'center',
  },
  acceptText: { color: '#FFFFFF', fontSize: 13, fontWeight: '700' },
});

import React, { useMemo } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { TrendingUp, Wallet } from 'lucide-react-native';
import { Colors } from '../../constants/theme';
import { useApp } from '../../contexts/AppContext';
import { formatDateLabel, formatINR } from '../../utils/format';
import { DemoBanner } from '../../components/DemoBanner';

const DEMO_BARS = [
  { day: 'Mon', amount: 850 },
  { day: 'Tue', amount: 1200 },
  { day: 'Wed', amount: 640 },
  { day: 'Thu', amount: 1580 },
  { day: 'Fri', amount: 1120 },
  { day: 'Sat', amount: 1890 },
  { day: 'Sun', amount: 940 },
];

export default function ProviderEarningsScreen() {
  const { colors, providerBookings } = useApp();

  const completed = useMemo(
    () => providerBookings.filter((b) => b.status === 'completed'),
    [providerBookings]
  );

  const totalCompletedEarnings = useMemo(
    () => completed.reduce((sum, b) => sum + b.totalPrice, 0),
    [completed]
  );

  const pendingEarnings = useMemo(
    () =>
      providerBookings
        .filter((b) => b.status === 'pending' || b.status === 'accepted' || b.status === 'in_progress')
        .reduce((sum, b) => sum + b.totalPrice, 0),
    [providerBookings]
  );

  const maxBar = Math.max(...DEMO_BARS.map((d) => d.amount));

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]} edges={['top']}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={[styles.title, { color: colors.text }]}>Earnings Dashboard</Text>
        <Text style={[styles.subtitle, { color: colors.textMuted }]}>
          Illustrative sample figures only — no real payouts
        </Text>

        <DemoBanner compact />

        <View style={[styles.heroCard, { backgroundColor: Colors.primary }]}>
          <View style={styles.heroRow}>
            <Wallet size={20} color="#E0E7FF" />
            <Text style={styles.heroLabel}>Completed Demo Earnings</Text>
          </View>
          <Text style={styles.heroValue}>{formatINR(totalCompletedEarnings)}</Text>
          <View style={styles.heroFooter}>
            <View style={styles.heroStat}>
              <Text style={styles.heroSubLabel}>Upcoming Value</Text>
              <Text style={styles.heroSubVal}>{formatINR(pendingEarnings)}</Text>
            </View>
            <View style={styles.heroStat}>
              <Text style={styles.heroSubLabel}>Completed Jobs</Text>
              <Text style={styles.heroSubVal}>{completed.length}</Text>
            </View>
          </View>
        </View>

        {/* Weekly Sample Chart */}
        <View
          style={[
            styles.card,
            { backgroundColor: colors.card, borderColor: colors.border },
          ]}
        >
          <View style={styles.cardHeader}>
            <Text style={[styles.cardTitle, { color: colors.text }]}>Weekly Sample Trend</Text>
            <View style={styles.trendChip}>
              <TrendingUp size={13} color={Colors.success} />
              <Text style={{ color: Colors.success, fontSize: 11, fontWeight: '700' }}>Demo</Text>
            </View>
          </View>

          <View style={styles.chart}>
            {DEMO_BARS.map((bar) => {
              const pct = Math.max(12, Math.round((bar.amount / maxBar) * 100));
              return (
                <View key={bar.day} style={styles.barCol}>
                  <Text style={[styles.barAmt, { color: colors.textMuted }]}>
                    {Math.round(bar.amount / 100) / 10}k
                  </Text>
                  <View style={[styles.barTrack, { backgroundColor: colors.inputBg }]}>
                    <View
                      style={[
                        styles.barFill,
                        { height: `${pct}%`, backgroundColor: Colors.primary },
                      ]}
                    />
                  </View>
                  <Text style={[styles.barDay, { color: colors.textSecondary }]}>{bar.day}</Text>
                </View>
              );
            })}
          </View>
        </View>

        {/* Completed Transactions */}
        <View
          style={[
            styles.card,
            { backgroundColor: colors.card, borderColor: colors.border },
          ]}
        >
          <Text style={[styles.cardTitle, { color: colors.text }]}>Completed Sample Jobs</Text>
          {completed.length === 0 ? (
            <Text style={[styles.empty, { color: colors.textMuted }]}>
              Complete a booking request to see it listed here.
            </Text>
          ) : (
            completed.map((bk, idx) => (
              <View
                key={bk.id}
                style={[
                  styles.txRow,
                  idx < completed.length - 1 && {
                    borderBottomWidth: 1,
                    borderBottomColor: colors.borderSubtle,
                  },
                ]}
              >
                <View style={{ flex: 1 }}>
                  <Text style={[styles.txTitle, { color: colors.text }]}>{bk.serviceName}</Text>
                  <Text style={[styles.txSub, { color: colors.textMuted }]}>
                    {bk.customerName} • {formatDateLabel(bk.date)}
                  </Text>
                </View>
                <Text style={[styles.txAmt, { color: Colors.success }]}>
                  +{formatINR(bk.totalPrice)}
                </Text>
              </View>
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
  title: { fontSize: 22, fontWeight: '800' },
  subtitle: { fontSize: 13, marginTop: -8 },
  heroCard: {
    borderRadius: 22,
    padding: 20,
    gap: 10,
  },
  heroRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  heroLabel: { color: '#E0E7FF', fontSize: 13, fontWeight: '600' },
  heroValue: { color: '#FFFFFF', fontSize: 34, fontWeight: '800' },
  heroFooter: { flexDirection: 'row', gap: 24, marginTop: 4 },
  heroStat: { gap: 2 },
  heroSubLabel: { color: 'rgba(255,255,255,0.75)', fontSize: 11 },
  heroSubVal: { color: '#FFFFFF', fontSize: 16, fontWeight: '800' },
  card: {
    borderRadius: 18,
    borderWidth: 1,
    padding: 16,
    gap: 12,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cardTitle: { fontSize: 16, fontWeight: '800' },
  trendChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: '#DCFCE7',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 999,
  },
  chart: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    height: 150,
    paddingTop: 8,
  },
  barCol: { alignItems: 'center', gap: 5, flex: 1 },
  barAmt: { fontSize: 10, fontWeight: '600' },
  barTrack: {
    width: 22,
    height: 104,
    borderRadius: 8,
    justifyContent: 'flex-end',
    overflow: 'hidden',
  },
  barFill: { width: '100%', borderRadius: 8 },
  barDay: { fontSize: 11, fontWeight: '600' },
  empty: { fontSize: 13 },
  txRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    gap: 10,
  },
  txTitle: { fontSize: 14, fontWeight: '700' },
  txSub: { fontSize: 12, marginTop: 2 },
  txAmt: { fontSize: 15, fontWeight: '800' },
});

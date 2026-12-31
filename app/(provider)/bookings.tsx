import React, { useMemo, useState } from 'react';
import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ClipboardList } from 'lucide-react-native';
import { Colors } from '../../constants/theme';
import { useApp } from '../../contexts/AppContext';
import { BookingCard } from '../../components/BookingCard';
import { EmptyState } from '../../components/EmptyState';

type ProviderTab = 'pending' | 'active' | 'completed';

export default function ProviderBookingsScreen() {
  const router = useRouter();
  const { colors, providerBookings, updateBookingStatus } = useApp();
  const [tab, setTab] = useState<ProviderTab>('pending');

  const filtered = useMemo(() => {
    return providerBookings.filter((b) => {
      if (tab === 'pending') return b.status === 'pending';
      if (tab === 'active') return b.status === 'accepted' || b.status === 'in_progress';
      return b.status === 'completed' || b.status === 'rejected' || b.status === 'cancelled';
    });
  }, [providerBookings, tab]);

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]} edges={['top']}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.text }]}>Booking Requests</Text>
        <Text style={[styles.subtitle, { color: colors.textMuted }]}>
          Accept, reject & update sample job statuses
        </Text>
      </View>

      <View style={styles.tabs}>
        {(['pending', 'active', 'completed'] as ProviderTab[]).map((key) => {
          const active = tab === key;
          const label =
            key === 'pending' ? 'Incoming' : key === 'active' ? 'In Progress' : 'History';
          return (
            <TouchableOpacity
              key={key}
              onPress={() => setTab(key)}
              style={[
                styles.tabBtn,
                {
                  backgroundColor: active ? Colors.primary : colors.surface,
                  borderColor: active ? Colors.primary : colors.border,
                },
              ]}
            >
              <Text
                style={[styles.tabText, { color: active ? '#FFFFFF' : colors.textSecondary }]}
              >
                {label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <BookingCard
            booking={item}
            perspective="provider"
            onPress={() =>
              router.push({ pathname: '/booking/[id]', params: { id: item.id } })
            }
            footer={
              item.status === 'pending' ? (
                <View style={styles.actionRow}>
                  <TouchableOpacity
                    onPress={() => updateBookingStatus(item.id, 'rejected')}
                    style={[styles.outlineBtn, { borderColor: Colors.danger }]}
                  >
                    <Text style={[styles.outlineText, { color: Colors.danger }]}>Reject</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={() => updateBookingStatus(item.id, 'accepted')}
                    style={[styles.solidBtn, { backgroundColor: Colors.primary }]}
                  >
                    <Text style={styles.solidText}>Accept</Text>
                  </TouchableOpacity>
                </View>
              ) : item.status === 'accepted' ? (
                <TouchableOpacity
                  onPress={() => updateBookingStatus(item.id, 'in_progress')}
                  style={[styles.solidBtn, { backgroundColor: '#7C3AED' }]}
                >
                  <Text style={styles.solidText}>Start Job</Text>
                </TouchableOpacity>
              ) : item.status === 'in_progress' ? (
                <TouchableOpacity
                  onPress={() => updateBookingStatus(item.id, 'completed')}
                  style={[styles.solidBtn, { backgroundColor: Colors.success }]}
                >
                  <Text style={styles.solidText}>Complete Job</Text>
                </TouchableOpacity>
              ) : undefined
            }
          />
        )}
        ListEmptyComponent={
          <EmptyState
            icon={<ClipboardList size={28} color={Colors.primary} />}
            title={`No ${tab} requests`}
            subtitle="Switch to Customer mode and book this provider to test live local updates."
          />
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  header: {
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 12,
  },
  title: { fontSize: 22, fontWeight: '800' },
  subtitle: { fontSize: 13, marginTop: 2 },
  tabs: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    gap: 8,
    marginBottom: 12,
  },
  tabBtn: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center',
  },
  tabText: { fontSize: 13, fontWeight: '700' },
  list: {
    paddingHorizontal: 16,
    paddingBottom: 24,
    gap: 12,
  },
  actionRow: { flexDirection: 'row', gap: 8 },
  outlineBtn: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 10,
    borderWidth: 1,
    alignItems: 'center',
  },
  outlineText: { fontSize: 13, fontWeight: '700' },
  solidBtn: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 10,
    alignItems: 'center',
  },
  solidText: { color: '#FFFFFF', fontSize: 13, fontWeight: '700' },
});

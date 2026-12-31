import React, { useMemo, useState } from 'react';
import {
  Alert,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CalendarDays } from 'lucide-react-native';
import { Colors } from '../../constants/theme';
import { useApp } from '../../contexts/AppContext';
import { BookingCard } from '../../components/BookingCard';
import { DemoBanner } from '../../components/DemoBanner';
import { EmptyState } from '../../components/EmptyState';

type BookingTab = 'upcoming' | 'completed' | 'cancelled';

export default function CustomerBookingsScreen() {
  const router = useRouter();
  const { colors, customerBookings, cancelBooking, updateBookingStatus } = useApp();
  const [tab, setTab] = useState<BookingTab>('upcoming');

  const filtered = useMemo(() => {
    return customerBookings.filter((b) => {
      if (tab === 'upcoming') {
        return b.status === 'pending' || b.status === 'accepted' || b.status === 'in_progress';
      }
      if (tab === 'completed') return b.status === 'completed';
      return b.status === 'cancelled' || b.status === 'rejected';
    });
  }, [customerBookings, tab]);

  const handleCancel = (bookingId: string) => {
    Alert.alert(
      'Cancel Sample Booking?',
      'This will mark the demo booking as cancelled in local storage.',
      [
        { text: 'Keep', style: 'cancel' },
        {
          text: 'Cancel Booking',
          style: 'destructive',
          onPress: () => cancelBooking(bookingId),
        },
      ]
    );
  };

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]} edges={['top']}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.text }]}>My Bookings</Text>
        <Text style={[styles.subtitle, { color: colors.textMuted }]}>
          Track and manage your local demo bookings
        </Text>
      </View>

      <View style={{ paddingHorizontal: 16, marginBottom: 10 }}>
        <DemoBanner compact />
      </View>

      <View style={styles.tabs}>
        {(['upcoming', 'completed', 'cancelled'] as BookingTab[]).map((key) => {
          const active = tab === key;
          const label =
            key === 'upcoming' ? 'Upcoming' : key === 'completed' ? 'Completed' : 'Cancelled';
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
                style={[
                  styles.tabText,
                  { color: active ? '#FFFFFF' : colors.textSecondary },
                ]}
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
            perspective="customer"
            onPress={() =>
              router.push({
                pathname: '/booking/[id]',
                params: { id: item.id },
              })
            }
            footer={
              tab === 'upcoming' ? (
                <View style={styles.actionRow}>
                  <TouchableOpacity
                    onPress={() => handleCancel(item.id)}
                    style={[styles.secondaryBtn, { borderColor: Colors.danger }]}
                  >
                    <Text style={[styles.secondaryBtnText, { color: Colors.danger }]}>Cancel</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={() => updateBookingStatus(item.id, 'completed')}
                    style={[styles.primaryBtn, { backgroundColor: Colors.success }]}
                  >
                    <Text style={styles.primaryBtnText}>Mark Completed (Demo)</Text>
                  </TouchableOpacity>
                </View>
              ) : undefined
            }
          />
        )}
        ListEmptyComponent={
          <EmptyState
            icon={<CalendarDays size={28} color={Colors.primary} />}
            title={`No ${tab} bookings`}
            subtitle="Book a sample service provider in Moga to test the complete local booking flow."
            actionLabel="Browse Services"
            onAction={() => router.push('/(customer)/explore')}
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
    paddingBottom: 10,
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
  },
  subtitle: {
    fontSize: 13,
    marginTop: 2,
  },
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
  tabText: {
    fontSize: 13,
    fontWeight: '700',
  },
  list: {
    paddingHorizontal: 16,
    paddingBottom: 24,
    gap: 12,
  },
  actionRow: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 4,
  },
  secondaryBtn: {
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: 10,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  secondaryBtnText: {
    fontSize: 12,
    fontWeight: '700',
  },
  primaryBtn: {
    flex: 1,
    paddingHorizontal: 12,
    paddingVertical: 9,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryBtnText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },
});

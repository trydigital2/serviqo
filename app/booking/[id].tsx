import React from 'react';
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft, Calendar, Clock, MapPin, Phone, User } from 'lucide-react-native';
import { Colors } from '../../constants/theme';
import { useApp } from '../../contexts/AppContext';
import { formatDateLabel, formatINR } from '../../utils/format';
import { StatusBadge } from '../../components/StatusBadge';
import { SmartImage } from '../../components/SmartImage';
import { DemoBanner } from '../../components/DemoBanner';
import { EmptyState } from '../../components/EmptyState';

export default function BookingDetailsScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { colors, bookings, role, updateBookingStatus, cancelBooking } = useApp();

  const booking = bookings.find((b) => b.id === id);

  if (!booking) {
    return (
      <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]}>
        <EmptyState
          icon={<Calendar size={28} color={Colors.primary} />}
          title="Booking not found"
          subtitle="This sample booking could not be located."
          actionLabel="Go Back"
          onAction={() => router.back()}
        />
      </SafeAreaView>
    );
  }

  const handleCancel = () => {
    Alert.alert('Cancel Booking?', 'Mark this demo booking as cancelled?', [
      { text: 'No', style: 'cancel' },
      { text: 'Yes, Cancel', style: 'destructive', onPress: () => cancelBooking(booking.id) },
    ]);
  };

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => router.back()}
          style={[styles.backBtn, { backgroundColor: colors.surface, borderColor: colors.border }]}
        >
          <ArrowLeft size={20} color={colors.text} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: colors.text }]}>Booking Details</Text>
        <StatusBadge status={booking.status} />
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <DemoBanner compact />

        <View
          style={[
            styles.card,
            { backgroundColor: colors.card, borderColor: colors.border },
          ]}
        >
          <Text style={[styles.idLabel, { color: colors.textMuted }]}>
            SAMPLE ID: {booking.id.toUpperCase()}
          </Text>
          <Text style={[styles.serviceName, { color: colors.text }]}>{booking.serviceName}</Text>

          <View style={styles.personRow}>
            <SmartImage
              uri={booking.providerImage}
              name={booking.providerName}
              style={styles.avatar}
              borderRadius={14}
            />
            <View style={{ flex: 1 }}>
              <Text style={[styles.personName, { color: colors.text }]}>{booking.providerName}</Text>
              <Text style={[styles.personSub, { color: colors.textMuted }]}>
                {booking.providerCategory} • {booking.providerLocation}
              </Text>
            </View>
          </View>
        </View>

        <View
          style={[
            styles.card,
            { backgroundColor: colors.card, borderColor: colors.border },
          ]}
        >
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Schedule & Location</Text>
          <View style={styles.infoRow}>
            <Calendar size={16} color={Colors.primary} />
            <Text style={[styles.infoText, { color: colors.textSecondary }]}>
              {formatDateLabel(booking.date)} ({booking.date})
            </Text>
          </View>
          <View style={styles.infoRow}>
            <Clock size={16} color={Colors.primary} />
            <Text style={[styles.infoText, { color: colors.textSecondary }]}>{booking.timeSlot}</Text>
          </View>
          <View style={styles.infoRow}>
            <MapPin size={16} color={Colors.primary} />
            <Text style={[styles.infoText, { color: colors.textSecondary }]}>
              {booking.address.line1}, {booking.address.area}, {booking.address.pincode}
            </Text>
          </View>
          <View style={styles.infoRow}>
            <User size={16} color={Colors.primary} />
            <Text style={[styles.infoText, { color: colors.textSecondary }]}>
              {booking.customerName}
            </Text>
          </View>
          <View style={styles.infoRow}>
            <Phone size={16} color={Colors.primary} />
            <Text style={[styles.infoText, { color: colors.textSecondary }]}>
              {booking.customerPhone}
            </Text>
          </View>
        </View>

        {booking.instructions ? (
          <View
            style={[
              styles.card,
              { backgroundColor: colors.card, borderColor: colors.border },
            ]}
          >
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Instructions</Text>
            <Text style={[styles.infoText, { color: colors.textSecondary }]}>
              {booking.instructions}
            </Text>
          </View>
        ) : null}

        <View
          style={[
            styles.card,
            { backgroundColor: colors.card, borderColor: colors.border },
          ]}
        >
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Bill Breakdown (Sample)</Text>
          <View style={styles.billRow}>
            <Text style={[styles.billLabel, { color: colors.textSecondary }]}>Service Charge</Text>
            <Text style={[styles.billVal, { color: colors.text }]}>
              {formatINR(booking.basePrice)}
            </Text>
          </View>
          <View style={styles.billRow}>
            <Text style={[styles.billLabel, { color: colors.textSecondary }]}>Visiting Fee</Text>
            <Text style={[styles.billVal, { color: colors.text }]}>
              {formatINR(booking.visitingFee)}
            </Text>
          </View>
          <View style={[styles.divider, { backgroundColor: colors.borderSubtle }]} />
          <View style={styles.billRow}>
            <Text style={[styles.totalLabel, { color: colors.text }]}>Total Estimate</Text>
            <Text style={[styles.totalVal, { color: Colors.primary }]}>
              {formatINR(booking.totalPrice)}
            </Text>
          </View>
        </View>

        {/* Actions */}
        {role === 'provider' && booking.status === 'pending' && (
          <View style={styles.btnRow}>
            <TouchableOpacity
              onPress={() => updateBookingStatus(booking.id, 'rejected')}
              style={[styles.outlineBtn, { borderColor: Colors.danger }]}
            >
              <Text style={[styles.outlineBtnText, { color: Colors.danger }]}>Reject</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => updateBookingStatus(booking.id, 'accepted')}
              style={[styles.solidBtn, { backgroundColor: Colors.primary }]}
            >
              <Text style={styles.solidBtnText}>Accept Job</Text>
            </TouchableOpacity>
          </View>
        )}

        {role === 'provider' && booking.status === 'accepted' && (
          <TouchableOpacity
            onPress={() => updateBookingStatus(booking.id, 'in_progress')}
            style={[styles.solidBtn, { backgroundColor: '#7C3AED' }]}
          >
            <Text style={styles.solidBtnText}>Start Job (In Progress)</Text>
          </TouchableOpacity>
        )}

        {role === 'provider' && booking.status === 'in_progress' && (
          <TouchableOpacity
            onPress={() => updateBookingStatus(booking.id, 'completed')}
            style={[styles.solidBtn, { backgroundColor: Colors.success }]}
          >
            <Text style={styles.solidBtnText}>Mark Job Completed</Text>
          </TouchableOpacity>
        )}

        {role === 'customer' &&
          (booking.status === 'pending' || booking.status === 'accepted') && (
            <TouchableOpacity
              onPress={handleCancel}
              style={[styles.outlineBtn, { borderColor: Colors.danger }]}
            >
              <Text style={[styles.outlineBtnText, { color: Colors.danger }]}>
                Cancel Booking
              </Text>
            </TouchableOpacity>
          )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 10,
    gap: 10,
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 17,
    fontWeight: '800',
    flex: 1,
  },
  content: {
    padding: 16,
    gap: 14,
    paddingBottom: 32,
  },
  card: {
    borderRadius: 18,
    borderWidth: 1,
    padding: 16,
    gap: 10,
  },
  idLabel: { fontSize: 11, fontWeight: '700', letterSpacing: 0.6 },
  serviceName: { fontSize: 19, fontWeight: '800' },
  personRow: { flexDirection: 'row', alignItems: 'center', gap: 12, marginTop: 2 },
  avatar: { width: 52, height: 52 },
  personName: { fontSize: 15, fontWeight: '700' },
  personSub: { fontSize: 12, marginTop: 2 },
  sectionTitle: { fontSize: 15, fontWeight: '800' },
  infoRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  infoText: { fontSize: 13, flex: 1, lineHeight: 19 },
  billRow: { flexDirection: 'row', justifyContent: 'space-between' },
  billLabel: { fontSize: 13 },
  billVal: { fontSize: 13, fontWeight: '700' },
  divider: { height: 1 },
  totalLabel: { fontSize: 15, fontWeight: '800' },
  totalVal: { fontSize: 18, fontWeight: '800' },
  btnRow: { flexDirection: 'row', gap: 10 },
  outlineBtn: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 14,
    borderWidth: 1.5,
    alignItems: 'center',
  },
  outlineBtnText: { fontSize: 14, fontWeight: '700' },
  solidBtn: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: 'center',
  },
  solidBtnText: { color: '#FFFFFF', fontSize: 14, fontWeight: '800' },
});

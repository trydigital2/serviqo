import React, { useMemo, useState } from 'react';
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { ArrowLeft, Calendar, Check, Clock, MapPin } from 'lucide-react-native';
import { TIME_SLOTS, VISITING_FEE } from '../../constants/config';
import { Colors } from '../../constants/theme';
import { useApp } from '../../contexts/AppContext';
import { Address } from '../../types';
import { formatINR, getNextDays } from '../../utils/format';
import { DemoBanner } from '../../components/DemoBanner';
import { SmartImage } from '../../components/SmartImage';

export default function NewBookingScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const params = useLocalSearchParams<{ providerId: string; serviceId?: string }>();
  const { colors, providers, customerProfile, createBooking } = useApp();

  const provider = providers.find((p) => p.id === params.providerId) ?? providers[0];
  const days = useMemo(() => getNextDays(7), []);

  const [selectedServiceId, setSelectedServiceId] = useState(
    params.serviceId && provider.services.some((s) => s.id === params.serviceId)
      ? params.serviceId
      : provider.services[0]?.id ?? ''
  );
  const [selectedDate, setSelectedDate] = useState(days[1]?.iso ?? days[0].iso);
  const [selectedSlot, setSelectedSlot] = useState(TIME_SLOTS[1]);
  const [selectedAddressId, setSelectedAddressId] = useState(
    customerProfile.addresses.find((a) => a.isDefault)?.id ??
      customerProfile.addresses[0]?.id ??
      'custom'
  );
  const [customLine1, setCustomLine1] = useState('');
  const [customArea, setCustomArea] = useState('Model Town, Moga');
  const [instructions, setInstructions] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const selectedService =
    provider.services.find((s) => s.id === selectedServiceId) ?? provider.services[0];
  const basePrice = selectedService?.price ?? provider.startingPrice;
  const totalPrice = basePrice + VISITING_FEE;

  const handleConfirm = async () => {
    let address: Address | undefined;

    if (selectedAddressId === 'custom') {
      if (!customLine1.trim()) {
        Alert.alert('Address Required', 'Please enter a street or house number.');
        return;
      }
      address = {
        id: 'addr-custom',
        label: 'Visit Address',
        line1: customLine1.trim(),
        area: customArea.trim() || 'Moga, Punjab',
        city: 'Moga',
        state: 'Punjab',
        pincode: '142001',
        isDefault: false,
      };
    } else {
      address = customerProfile.addresses.find((a) => a.id === selectedAddressId);
    }

    if (!address) {
      Alert.alert('Address Required', 'Please select a service address.');
      return;
    }

    setSubmitting(true);
    try {
      const booking = await createBooking({
        providerId: provider.id,
        serviceId: selectedService?.id ?? 'custom',
        date: selectedDate,
        timeSlot: selectedSlot,
        address,
        instructions,
      });
      router.replace({
        pathname: '/booking/success',
        params: { bookingId: booking.id },
      });
    } catch {
      Alert.alert('Booking Error', 'Could not create sample booking. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <View style={[styles.safe, { backgroundColor: colors.background }]}>
      <SafeAreaView edges={['top']} style={{ backgroundColor: colors.surface }}>
        <View style={styles.header}>
          <TouchableOpacity
            onPress={() => router.back()}
            style={[styles.backBtn, { backgroundColor: colors.inputBg }]}
          >
            <ArrowLeft size={20} color={colors.text} />
          </TouchableOpacity>
          <Text style={[styles.headerTitle, { color: colors.text }]}>Book Service</Text>
          <View style={{ width: 40 }} />
        </View>
      </SafeAreaView>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ padding: 16, gap: 18, paddingBottom: 120 + insets.bottom }}
      >
        <DemoBanner compact />

        {/* Provider Summary */}
        <View
          style={[
            styles.providerSummary,
            { backgroundColor: colors.card, borderColor: colors.border },
          ]}
        >
          <SmartImage
            uri={provider.profileImage}
            name={provider.name}
            style={styles.avatar}
            borderRadius={14}
          />
          <View style={{ flex: 1 }}>
            <Text style={[styles.providerName, { color: colors.text }]}>{provider.name}</Text>
            <Text style={[styles.providerMeta, { color: colors.textMuted }]}>
              {provider.categoryName} • {provider.location}
            </Text>
          </View>
        </View>

        {/* Step 1: Service */}
        <View style={styles.section}>
          <Text style={[styles.stepTitle, { color: colors.text }]}>1. Select Service</Text>
          <View style={{ gap: 8 }}>
            {provider.services.map((srv) => {
              const active = srv.id === selectedServiceId;
              return (
                <TouchableOpacity
                  key={srv.id}
                  onPress={() => setSelectedServiceId(srv.id)}
                  style={[
                    styles.optionRow,
                    {
                      backgroundColor: colors.card,
                      borderColor: active ? Colors.primary : colors.border,
                      borderWidth: active ? 1.8 : 1,
                    },
                  ]}
                >
                  <View style={{ flex: 1 }}>
                    <Text style={[styles.optionTitle, { color: colors.text }]}>{srv.name}</Text>
                    <Text style={[styles.optionSub, { color: colors.textMuted }]}>
                      Est. {srv.durationMinutes} mins
                    </Text>
                  </View>
                  <Text style={[styles.optionPrice, { color: Colors.primary }]}>
                    {formatINR(srv.price)}
                  </Text>
                  {active && <Check size={18} color={Colors.primary} />}
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* Step 2: Date */}
        <View style={styles.section}>
          <View style={styles.labelRow}>
            <Calendar size={16} color={Colors.primary} />
            <Text style={[styles.stepTitle, { color: colors.text }]}>2. Select Date</Text>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8 }}>
            {days.map((d) => {
              const active = d.iso === selectedDate;
              return (
                <TouchableOpacity
                  key={d.iso}
                  onPress={() => setSelectedDate(d.iso)}
                  style={[
                    styles.dayCard,
                    {
                      backgroundColor: active ? Colors.primary : colors.card,
                      borderColor: active ? Colors.primary : colors.border,
                    },
                  ]}
                >
                  <Text style={[styles.dayLabel, { color: active ? '#E0E7FF' : colors.textMuted }]}>
                    {d.day}
                  </Text>
                  <Text style={[styles.dayNum, { color: active ? '#FFFFFF' : colors.text }]}>
                    {d.dateNum}
                  </Text>
                  <Text style={[styles.dayLabel, { color: active ? '#E0E7FF' : colors.textMuted }]}>
                    {d.month}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </View>

        {/* Step 3: Time Slot */}
        <View style={styles.section}>
          <View style={styles.labelRow}>
            <Clock size={16} color={Colors.primary} />
            <Text style={[styles.stepTitle, { color: colors.text }]}>3. Select Time Slot</Text>
          </View>
          <View style={styles.slotGrid}>
            {TIME_SLOTS.map((slot) => {
              const active = slot === selectedSlot;
              return (
                <TouchableOpacity
                  key={slot}
                  onPress={() => setSelectedSlot(slot)}
                  style={[
                    styles.slotBtn,
                    {
                      backgroundColor: active ? Colors.primary : colors.card,
                      borderColor: active ? Colors.primary : colors.border,
                    },
                  ]}
                >
                  <Text
                    style={[
                      styles.slotText,
                      { color: active ? '#FFFFFF' : colors.textSecondary },
                    ]}
                  >
                    {slot}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* Step 4: Address */}
        <View style={styles.section}>
          <View style={styles.labelRow}>
            <MapPin size={16} color={Colors.primary} />
            <Text style={[styles.stepTitle, { color: colors.text }]}>4. Service Address</Text>
          </View>
          <View style={{ gap: 8 }}>
            {customerProfile.addresses.map((addr) => {
              const active = addr.id === selectedAddressId;
              return (
                <TouchableOpacity
                  key={addr.id}
                  onPress={() => setSelectedAddressId(addr.id)}
                  style={[
                    styles.optionRow,
                    {
                      backgroundColor: colors.card,
                      borderColor: active ? Colors.primary : colors.border,
                      borderWidth: active ? 1.8 : 1,
                    },
                  ]}
                >
                  <View style={{ flex: 1 }}>
                    <Text style={[styles.optionTitle, { color: colors.text }]}>{addr.label}</Text>
                    <Text style={[styles.optionSub, { color: colors.textMuted }]}>
                      {addr.line1}, {addr.area}
                    </Text>
                  </View>
                  {active && <Check size={18} color={Colors.primary} />}
                </TouchableOpacity>
              );
            })}

            <TouchableOpacity
              onPress={() => setSelectedAddressId('custom')}
              style={[
                styles.optionRow,
                {
                  backgroundColor: colors.card,
                  borderColor: selectedAddressId === 'custom' ? Colors.primary : colors.border,
                  borderWidth: selectedAddressId === 'custom' ? 1.8 : 1,
                },
              ]}
            >
              <Text style={[styles.optionTitle, { color: colors.text, flex: 1 }]}>
                + Enter another Moga address
              </Text>
              {selectedAddressId === 'custom' && <Check size={18} color={Colors.primary} />}
            </TouchableOpacity>

            {selectedAddressId === 'custom' && (
              <View style={{ gap: 8 }}>
                <TextInput
                  value={customLine1}
                  onChangeText={setCustomLine1}
                  placeholder="House / Street / Landmark"
                  placeholderTextColor={colors.textMuted}
                  style={[
                    styles.input,
                    { backgroundColor: colors.surface, borderColor: colors.border, color: colors.text },
                  ]}
                />
                <TextInput
                  value={customArea}
                  onChangeText={setCustomArea}
                  placeholder="Area (e.g. Civil Lines, Moga)"
                  placeholderTextColor={colors.textMuted}
                  style={[
                    styles.input,
                    { backgroundColor: colors.surface, borderColor: colors.border, color: colors.text },
                  ]}
                />
              </View>
            )}
          </View>
        </View>

        {/* Step 5: Instructions */}
        <View style={styles.section}>
          <Text style={[styles.stepTitle, { color: colors.text }]}>
            5. Additional Instructions (Optional)
          </Text>
          <TextInput
            value={instructions}
            onChangeText={setInstructions}
            placeholder="Share issue details, parking note, or tools needed..."
            placeholderTextColor={colors.textMuted}
            multiline
            numberOfLines={3}
            style={[
              styles.textArea,
              { backgroundColor: colors.surface, borderColor: colors.border, color: colors.text },
            ]}
          />
        </View>

        {/* Step 6: Price Summary */}
        <View
          style={[
            styles.summaryCard,
            { backgroundColor: colors.card, borderColor: colors.border },
          ]}
        >
          <Text style={[styles.stepTitle, { color: colors.text }]}>Price Estimate (Sample)</Text>
          <View style={styles.sumRow}>
            <Text style={[styles.sumLabel, { color: colors.textSecondary }]}>
              {selectedService?.name ?? 'Service charge'}
            </Text>
            <Text style={[styles.sumVal, { color: colors.text }]}>{formatINR(basePrice)}</Text>
          </View>
          <View style={styles.sumRow}>
            <Text style={[styles.sumLabel, { color: colors.textSecondary }]}>
              Visiting & inspection fee
            </Text>
            <Text style={[styles.sumVal, { color: colors.text }]}>{formatINR(VISITING_FEE)}</Text>
          </View>
          <View style={[styles.sumDivider, { backgroundColor: colors.border }]} />
          <View style={styles.sumRow}>
            <Text style={[styles.totalLabel, { color: colors.text }]}>Estimated Total</Text>
            <Text style={[styles.totalVal, { color: Colors.primary }]}>{formatINR(totalPrice)}</Text>
          </View>
          <Text style={[styles.payNote, { color: colors.textMuted }]}>
            No online payment charged. Stored locally as a demo booking.
          </Text>
        </View>
      </ScrollView>

      {/* Confirm Footer */}
      <View
        style={[
          styles.footer,
          {
            backgroundColor: colors.surface,
            borderTopColor: colors.border,
            paddingBottom: Math.max(insets.bottom, 14),
          },
        ]}
      >
        <View>
          <Text style={[styles.footerSub, { color: colors.textMuted }]}>Total Estimate</Text>
          <Text style={[styles.footerTotal, { color: colors.text }]}>{formatINR(totalPrice)}</Text>
        </View>
        <TouchableOpacity
          activeOpacity={0.88}
          disabled={submitting}
          onPress={handleConfirm}
          style={[styles.confirmBtn, { backgroundColor: Colors.primary, opacity: submitting ? 0.6 : 1 }]}
        >
          <Text style={styles.confirmBtnText}>
            {submitting ? 'Booking...' : 'Confirm Booking'}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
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
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 17,
    fontWeight: '800',
  },
  providerSummary: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 12,
    borderRadius: 16,
    borderWidth: 1,
  },
  avatar: {
    width: 52,
    height: 52,
  },
  providerName: {
    fontSize: 15,
    fontWeight: '700',
  },
  providerMeta: {
    fontSize: 12,
    marginTop: 2,
  },
  section: { gap: 10 },
  labelRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  stepTitle: { fontSize: 16, fontWeight: '800' },
  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    padding: 13,
    borderRadius: 14,
  },
  optionTitle: { fontSize: 14, fontWeight: '700' },
  optionSub: { fontSize: 12, marginTop: 2 },
  optionPrice: { fontSize: 15, fontWeight: '800' },
  dayCard: {
    width: 66,
    paddingVertical: 12,
    borderRadius: 14,
    borderWidth: 1,
    alignItems: 'center',
    gap: 2,
  },
  dayLabel: { fontSize: 11, fontWeight: '600' },
  dayNum: { fontSize: 18, fontWeight: '800' },
  slotGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  slotBtn: {
    width: '48.5%',
    paddingVertical: 11,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center',
  },
  slotText: { fontSize: 12, fontWeight: '700' },
  input: {
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 11,
    fontSize: 14,
  },
  textArea: {
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 11,
    fontSize: 14,
    minHeight: 86,
    textAlignVertical: 'top',
  },
  summaryCard: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 14,
    gap: 8,
  },
  sumRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  sumLabel: { fontSize: 13 },
  sumVal: { fontSize: 13, fontWeight: '700' },
  sumDivider: { height: 1, marginVertical: 2 },
  totalLabel: { fontSize: 15, fontWeight: '800' },
  totalVal: { fontSize: 18, fontWeight: '800' },
  payNote: { fontSize: 11, marginTop: 2 },
  footer: {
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
    gap: 12,
  },
  footerSub: { fontSize: 11, fontWeight: '600' },
  footerTotal: { fontSize: 20, fontWeight: '800' },
  confirmBtn: {
    paddingHorizontal: 24,
    paddingVertical: 14,
    borderRadius: 14,
  },
  confirmBtnText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '800',
  },
});

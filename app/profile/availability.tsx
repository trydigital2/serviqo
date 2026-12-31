import React, { useState } from 'react';
import {
  Alert,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft, Clock } from 'lucide-react-native';
import { WORKING_DAYS } from '../../constants/config';
import { Colors } from '../../constants/theme';
import { useApp } from '../../contexts/AppContext';
import { DayOfWeek } from '../../types';

const START_HOURS = ['07:00 AM', '08:00 AM', '09:00 AM', '10:00 AM'];
const END_HOURS = ['05:00 PM', '06:00 PM', '07:00 PM', '08:00 PM', '09:00 PM'];

export default function AvailabilityScreen() {
  const router = useRouter();
  const { colors, providerProfile, updateProviderAvailability } = useApp();

  const [isAvailableNow, setIsAvailableNow] = useState(
    providerProfile.availability.isAvailableNow
  );
  const [workingDays, setWorkingDays] = useState<DayOfWeek[]>(
    providerProfile.availability.workingDays
  );
  const [startTime, setStartTime] = useState(providerProfile.availability.startTime);
  const [endTime, setEndTime] = useState(providerProfile.availability.endTime);

  const toggleDay = (day: DayOfWeek) => {
    setWorkingDays((prev) =>
      prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day]
    );
  };

  const handleSave = async () => {
    await updateProviderAvailability({
      isAvailableNow,
      workingDays,
      startTime,
      endTime,
    });
    Alert.alert('Availability Updated', 'Your sample schedule has been saved locally.');
    router.back();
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
        <Text style={[styles.title, { color: colors.text }]}>Availability</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <View
          style={[
            styles.card,
            { backgroundColor: colors.card, borderColor: colors.border },
          ]}
        >
          <View style={styles.switchRow}>
            <View style={{ flex: 1 }}>
              <Text style={[styles.cardTitle, { color: colors.text }]}>Available for Bookings</Text>
              <Text style={[styles.sub, { color: colors.textMuted }]}>
                Synced with Customer search status
              </Text>
            </View>
            <Switch
              value={isAvailableNow}
              onValueChange={setIsAvailableNow}
              trackColor={{ false: '#CBD5E1', true: Colors.success }}
              thumbColor="#FFFFFF"
            />
          </View>
        </View>

        <View
          style={[
            styles.card,
            { backgroundColor: colors.card, borderColor: colors.border },
          ]}
        >
          <Text style={[styles.cardTitle, { color: colors.text }]}>Working Days</Text>
          <View style={styles.daysRow}>
            {WORKING_DAYS.map((day) => {
              const active = workingDays.includes(day);
              return (
                <TouchableOpacity
                  key={day}
                  onPress={() => toggleDay(day)}
                  style={[
                    styles.dayChip,
                    {
                      backgroundColor: active ? Colors.primary : colors.inputBg,
                    },
                  ]}
                >
                  <Text
                    style={[
                      styles.dayText,
                      { color: active ? '#FFFFFF' : colors.textSecondary },
                    ]}
                  >
                    {day}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        <View
          style={[
            styles.card,
            { backgroundColor: colors.card, borderColor: colors.border },
          ]}
        >
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
            <Clock size={16} color={Colors.primary} />
            <Text style={[styles.cardTitle, { color: colors.text }]}>Start Time</Text>
          </View>
          <View style={styles.daysRow}>
            {START_HOURS.map((h) => {
              const active = startTime === h;
              return (
                <TouchableOpacity
                  key={h}
                  onPress={() => setStartTime(h)}
                  style={[
                    styles.hourChip,
                    { backgroundColor: active ? Colors.primary : colors.inputBg },
                  ]}
                >
                  <Text style={[styles.dayText, { color: active ? '#FFFFFF' : colors.textSecondary }]}>
                    {h}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          <Text style={[styles.cardTitle, { color: colors.text, marginTop: 8 }]}>End Time</Text>
          <View style={styles.daysRow}>
            {END_HOURS.map((h) => {
              const active = endTime === h;
              return (
                <TouchableOpacity
                  key={h}
                  onPress={() => setEndTime(h)}
                  style={[
                    styles.hourChip,
                    { backgroundColor: active ? Colors.primary : colors.inputBg },
                  ]}
                >
                  <Text style={[styles.dayText, { color: active ? '#FFFFFF' : colors.textSecondary }]}>
                    {h}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        <TouchableOpacity
          onPress={handleSave}
          style={[styles.saveBtn, { backgroundColor: Colors.primary }]}
        >
          <Text style={styles.saveBtnText}>Save Availability</Text>
        </TouchableOpacity>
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
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: { fontSize: 17, fontWeight: '800' },
  content: { padding: 16, gap: 14 },
  card: {
    borderRadius: 18,
    borderWidth: 1,
    padding: 16,
    gap: 12,
  },
  switchRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  cardTitle: { fontSize: 15, fontWeight: '800' },
  sub: { fontSize: 12, marginTop: 2 },
  daysRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  dayChip: {
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: 10,
  },
  hourChip: {
    paddingHorizontal: 12,
    paddingVertical: 9,
    borderRadius: 10,
  },
  dayText: { fontSize: 12, fontWeight: '700' },
  saveBtn: {
    paddingVertical: 15,
    borderRadius: 14,
    alignItems: 'center',
  },
  saveBtnText: { color: '#FFFFFF', fontSize: 15, fontWeight: '800' },
});

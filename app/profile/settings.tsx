import React from 'react';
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
import { ArrowLeft, Moon, RotateCcw, Sun, Smartphone } from 'lucide-react-native';
import { Colors } from '../../constants/theme';
import { useApp } from '../../contexts/AppContext';
import { ThemeMode } from '../../types';
import { RoleSwitcherCard } from '../../components/RoleSwitcherCard';
import { DemoBanner } from '../../components/DemoBanner';

export default function SettingsScreen() {
  const router = useRouter();
  const { colors, preferences, setThemeMode, updatePreferences, resetDemoData } = useApp();

  const themeOptions: { key: ThemeMode; label: string; icon: React.ReactNode }[] = [
    { key: 'light', label: 'Light', icon: <Sun size={16} color={Colors.primary} /> },
    { key: 'dark', label: 'Dark', icon: <Moon size={16} color={Colors.primary} /> },
    { key: 'system', label: 'System', icon: <Smartphone size={16} color={Colors.primary} /> },
  ];

  const handleReset = () => {
    Alert.alert(
      'Reset All Demo Data?',
      'This will restore default mock bookings, favorites, profiles, and services.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Reset',
          style: 'destructive',
          onPress: async () => {
            await resetDemoData();
            router.replace('/(customer)');
          },
        },
      ]
    );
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
        <Text style={[styles.title, { color: colors.text }]}>Settings</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <RoleSwitcherCard />

        {/* Theme */}
        <View
          style={[
            styles.card,
            { backgroundColor: colors.card, borderColor: colors.border },
          ]}
        >
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Appearance</Text>
          <View style={styles.themeRow}>
            {themeOptions.map((opt) => {
              const active = preferences.themeMode === opt.key;
              return (
                <TouchableOpacity
                  key={opt.key}
                  onPress={() => setThemeMode(opt.key)}
                  style={[
                    styles.themeBtn,
                    {
                      backgroundColor: active ? colors.chipBg : colors.inputBg,
                      borderColor: active ? Colors.primary : 'transparent',
                      borderWidth: 1.5,
                    },
                  ]}
                >
                  {opt.icon}
                  <Text
                    style={[
                      styles.themeText,
                      { color: active ? Colors.primary : colors.textSecondary },
                    ]}
                  >
                    {opt.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* Toggles */}
        <View
          style={[
            styles.card,
            { backgroundColor: colors.card, borderColor: colors.border },
          ]}
        >
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Preferences</Text>

          <View style={styles.toggleRow}>
            <View style={{ flex: 1 }}>
              <Text style={[styles.rowLabel, { color: colors.text }]}>Notifications (Demo)</Text>
              <Text style={[styles.rowSub, { color: colors.textMuted }]}>
                Local preference toggle only
              </Text>
            </View>
            <Switch
              value={preferences.notificationsEnabled}
              onValueChange={(val) => updatePreferences({ notificationsEnabled: val })}
              trackColor={{ false: '#CBD5E1', true: Colors.primary }}
              thumbColor="#FFFFFF"
            />
          </View>

          <View style={[styles.divider, { backgroundColor: colors.borderSubtle }]} />

          <View style={styles.toggleRow}>
            <View style={{ flex: 1 }}>
              <Text style={[styles.rowLabel, { color: colors.text }]}>Show Sample Data Notice</Text>
              <Text style={[styles.rowSub, { color: colors.textMuted }]}>
                Display demo reminder banner on Home
              </Text>
            </View>
            <Switch
              value={preferences.demoBannerVisible}
              onValueChange={(val) => updatePreferences({ demoBannerVisible: val })}
              trackColor={{ false: '#CBD5E1', true: Colors.primary }}
              thumbColor="#FFFFFF"
            />
          </View>
        </View>

        <DemoBanner />

        <TouchableOpacity
          onPress={handleReset}
          style={[styles.resetBtn, { borderColor: Colors.danger }]}
        >
          <RotateCcw size={16} color={Colors.danger} />
          <Text style={[styles.resetText, { color: Colors.danger }]}>Reset Sample Demo Data</Text>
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
  sectionTitle: { fontSize: 15, fontWeight: '800' },
  themeRow: { flexDirection: 'row', gap: 8 },
  themeBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 11,
    borderRadius: 12,
  },
  themeText: { fontSize: 13, fontWeight: '700' },
  toggleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  rowLabel: { fontSize: 14, fontWeight: '700' },
  rowSub: { fontSize: 12, marginTop: 1 },
  divider: { height: 1 },
  resetBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 14,
    borderRadius: 14,
    borderWidth: 1.5,
  },
  resetText: { fontSize: 14, fontWeight: '700' },
});

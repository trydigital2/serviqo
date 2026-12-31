import React from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Briefcase,
  ChevronRight,
  Clock,
  Settings,
  Wallet,
} from 'lucide-react-native';
import { Brand, Colors, Shadows } from '../../constants/theme';
import { useApp } from '../../contexts/AppContext';
import { SmartImage } from '../../components/SmartImage';
import { RoleSwitcherCard } from '../../components/RoleSwitcherCard';
import { DemoBanner } from '../../components/DemoBanner';

export default function ProviderProfileScreen() {
  const router = useRouter();
  const { colors, isDark, providerProfile, activeProvider } = useApp();

  const items = [
    {
      label: 'Availability & Working Hours',
      subtitle: `${providerProfile.availability.workingDays.join(', ')} • ${providerProfile.availability.startTime}`,
      icon: <Clock size={18} color={Colors.primary} />,
      onPress: () => router.push('/profile/availability'),
    },
    {
      label: 'Manage Services & Pricing',
      subtitle: `${activeProvider?.services.length ?? 0} services listed`,
      icon: <Briefcase size={18} color={Colors.secondary} />,
      onPress: () => router.push('/(provider)/services'),
    },
    {
      label: 'Demo Earnings Overview',
      subtitle: 'View weekly trend & completed jobs',
      icon: <Wallet size={18} color={Colors.success} />,
      onPress: () => router.push('/(provider)/earnings'),
    },
    {
      label: 'App Settings & Theme',
      subtitle: 'Dark mode, notifications & reset demo data',
      icon: <Settings size={18} color="#7C3AED" />,
      onPress: () => router.push('/profile/settings'),
    },
  ];

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]} edges={['top']}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={[styles.title, { color: colors.text }]}>Provider Profile</Text>

        <View
          style={[
            styles.profileCard,
            { backgroundColor: colors.card, borderColor: colors.border },
            !isDark && Shadows.sm,
          ]}
        >
          <SmartImage
            uri={providerProfile.profileImage}
            name={providerProfile.ownerName}
            style={styles.avatar}
            borderRadius={34}
          />
          <View style={{ flex: 1, gap: 2 }}>
            <Text style={[styles.name, { color: colors.text }]}>
              {providerProfile.businessName}
            </Text>
            <Text style={[styles.meta, { color: Colors.primary, fontWeight: '700' }]}>
              {providerProfile.categoryName} • {providerProfile.experience} yrs exp
            </Text>
            <Text style={[styles.meta, { color: colors.textMuted }]}>
              {providerProfile.area} • {providerProfile.phone}
            </Text>
          </View>
        </View>

        <RoleSwitcherCard />

        <View
          style={[
            styles.menuCard,
            { backgroundColor: colors.card, borderColor: colors.border },
          ]}
        >
          {items.map((item, idx) => (
            <TouchableOpacity
              key={item.label}
              activeOpacity={0.75}
              onPress={item.onPress}
              style={[
                styles.menuRow,
                idx < items.length - 1 && {
                  borderBottomWidth: 1,
                  borderBottomColor: colors.borderSubtle,
                },
              ]}
            >
              <View style={[styles.menuIcon, { backgroundColor: colors.inputBg }]}>
                {item.icon}
              </View>
              <View style={{ flex: 1 }}>
                <Text style={[styles.menuLabel, { color: colors.text }]}>{item.label}</Text>
                <Text style={[styles.menuSub, { color: colors.textMuted }]}>{item.subtitle}</Text>
              </View>
              <ChevronRight size={18} color={colors.textMuted} />
            </TouchableOpacity>
          ))}
        </View>

        <DemoBanner />

        <Text style={[styles.footer, { color: colors.textMuted }]}>
          {Brand.name} Provider Demo • {Brand.city}
        </Text>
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
  profileCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    padding: 16,
    borderRadius: 20,
    borderWidth: 1,
  },
  avatar: { width: 68, height: 68 },
  name: { fontSize: 17, fontWeight: '800' },
  meta: { fontSize: 12 },
  menuCard: {
    borderRadius: 18,
    borderWidth: 1,
    overflow: 'hidden',
  },
  menuRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 14,
    paddingVertical: 14,
  },
  menuIcon: {
    width: 38,
    height: 38,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  menuLabel: { fontSize: 15, fontWeight: '700' },
  menuSub: { fontSize: 12, marginTop: 1 },
  footer: { fontSize: 12, textAlign: 'center', marginTop: 4 },
});

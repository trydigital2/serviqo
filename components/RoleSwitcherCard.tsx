import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useRouter } from 'expo-router';
import { ArrowLeftRight, Briefcase, User } from 'lucide-react-native';
import { Colors } from '../constants/theme';
import { useApp } from '../contexts/AppContext';
import { UserRole } from '../types';

export function RoleSwitcherCard() {
  const { role, switchRole, colors, isDark } = useApp();
  const router = useRouter();

  const handleSelect = async (next: UserRole) => {
    if (next === role) return;
    await switchRole(next);
    if (next === 'provider') {
      router.replace('/(provider)');
    } else {
      router.replace('/(customer)');
    }
  };

  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: colors.card,
          borderColor: colors.border,
        },
      ]}
    >
      <View style={styles.header}>
        <View style={[styles.iconWrap, { backgroundColor: isDark ? '#1E1B4B' : Colors.primaryLight }]}>
          <ArrowLeftRight size={18} color={Colors.primary} />
        </View>
        <View style={{ flex: 1 }}>
          <Text style={[styles.title, { color: colors.text }]}>Demo Role Switcher</Text>
          <Text style={[styles.subtitle, { color: colors.textMuted }]}>
            Switch between Customer and Service Provider mode instantly
          </Text>
        </View>
      </View>

      <View
        style={[
          styles.toggleWrap,
          { backgroundColor: isDark ? '#0F172A' : '#F1F5F9' },
        ]}
      >
        <TouchableOpacity
          activeOpacity={0.85}
          onPress={() => handleSelect('customer')}
          style={[
            styles.toggleBtn,
            role === 'customer' && { backgroundColor: Colors.primary },
          ]}
        >
          <User size={15} color={role === 'customer' ? '#FFFFFF' : colors.textSecondary} />
          <Text
            style={[
              styles.toggleText,
              { color: role === 'customer' ? '#FFFFFF' : colors.textSecondary },
            ]}
          >
            Customer
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          activeOpacity={0.85}
          onPress={() => handleSelect('provider')}
          style={[
            styles.toggleBtn,
            role === 'provider' && { backgroundColor: Colors.primary },
          ]}
        >
          <Briefcase size={15} color={role === 'provider' ? '#FFFFFF' : colors.textSecondary} />
          <Text
            style={[
              styles.toggleText,
              { color: role === 'provider' ? '#FFFFFF' : colors.textSecondary },
            ]}
          >
            Provider
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 18,
    borderWidth: 1,
    padding: 14,
    gap: 12,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  iconWrap: {
    width: 38,
    height: 38,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 15,
    fontWeight: '700',
  },
  subtitle: {
    fontSize: 12,
    marginTop: 1,
  },
  toggleWrap: {
    flexDirection: 'row',
    borderRadius: 12,
    padding: 4,
    gap: 4,
  },
  toggleBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 10,
    borderRadius: 9,
  },
  toggleText: {
    fontSize: 13,
    fontWeight: '700',
  },
});

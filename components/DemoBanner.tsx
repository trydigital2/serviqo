import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Info, X } from 'lucide-react-native';
import { Brand, Colors } from '../constants/theme';
import { useApp } from '../contexts/AppContext';

interface DemoBannerProps {
  compact?: boolean;
  allowDismiss?: boolean;
}

export function DemoBanner({ compact = false, allowDismiss = false }: DemoBannerProps) {
  const { isDark, preferences, updatePreferences } = useApp();

  if (allowDismiss && !preferences.demoBannerVisible) return null;

  return (
    <View
      style={[
        styles.container,
        compact && styles.compact,
        {
          backgroundColor: isDark ? '#1E1B4B' : Colors.primaryLight,
          borderColor: isDark ? '#3730A3' : '#C7D2FE',
        },
      ]}
    >
      <Info size={compact ? 14 : 16} color={isDark ? '#A5B4FC' : Colors.primary} />
      <Text
        style={[
          styles.text,
          compact && styles.compactText,
          { color: isDark ? '#E0E7FF' : '#312E81' },
        ]}
        numberOfLines={compact ? 1 : 2}
      >
        {compact
          ? 'Sample demo data only — local preview mode'
          : Brand.demoNotice}
      </Text>
      {allowDismiss && (
        <TouchableOpacity
          onPress={() => updatePreferences({ demoBannerVisible: false })}
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
        >
          <X size={15} color={isDark ? '#A5B4FC' : Colors.primary} />
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 12,
    borderWidth: 1,
  },
  compact: {
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 10,
  },
  text: {
    flex: 1,
    fontSize: 12,
    lineHeight: 16,
    fontWeight: '500',
  },
  compactText: {
    fontSize: 11,
  },
});

import React, { useState } from 'react';
import { Image, ImageStyle, StyleProp, StyleSheet, Text, View } from 'react-native';
import { Colors } from '../constants/theme';

interface SmartImageProps {
  uri?: string;
  name?: string;
  style: StyleProp<ImageStyle>;
  borderRadius?: number;
  fallbackBg?: string;
  fallbackTextColor?: string;
  fontSize?: number;
}

export function SmartImage({
  uri,
  name = 'S',
  style,
  borderRadius = 14,
  fallbackBg = Colors.primaryLight,
  fallbackTextColor = Colors.primary,
  fontSize = 18,
}: SmartImageProps) {
  const [failed, setFailed] = useState(false);

  const initials = name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');

  if (!uri || failed) {
    return (
      <View
        style={[
          style,
          styles.fallback,
          { backgroundColor: fallbackBg, borderRadius },
        ]}
      >
        <Text style={[styles.initials, { color: fallbackTextColor, fontSize }]}>
          {initials || 'SQ'}
        </Text>
      </View>
    );
  }

  return (
    <Image
      source={{ uri }}
      style={[style, { borderRadius }]}
      resizeMode="cover"
      onError={() => setFailed(true)}
    />
  );
}

const styles = StyleSheet.create({
  fallback: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  initials: {
    fontWeight: '700',
    letterSpacing: 0.5,
  },
});

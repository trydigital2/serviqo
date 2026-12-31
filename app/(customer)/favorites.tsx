import React from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Heart } from 'lucide-react-native';
import { Colors } from '../../constants/theme';
import { useApp } from '../../contexts/AppContext';
import { ProviderCard } from '../../components/ProviderCard';
import { EmptyState } from '../../components/EmptyState';

export default function FavoritesScreen() {
  const router = useRouter();
  const { colors, favoriteProviders } = useApp();

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]} edges={['top']}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.text }]}>Saved Professionals</Text>
        <Text style={[styles.subtitle, { color: colors.textMuted }]}>
          {favoriteProviders.length} favorite{favoriteProviders.length === 1 ? '' : 's'} saved locally
        </Text>
      </View>

      <FlatList
        data={favoriteProviders}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <ProviderCard
            provider={item}
            onPress={() =>
              router.push({
                pathname: '/provider/[id]',
                params: { id: item.id },
              })
            }
          />
        )}
        ListEmptyComponent={
          <EmptyState
            icon={<Heart size={28} color={Colors.primary} />}
            title="No favorites yet"
            subtitle="Tap the heart icon on any sample professional to save them here for quick booking."
            actionLabel="Explore Professionals"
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
    paddingBottom: 12,
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
  },
  subtitle: {
    fontSize: 13,
    marginTop: 2,
  },
  list: {
    paddingHorizontal: 16,
    paddingBottom: 24,
    gap: 10,
  },
});

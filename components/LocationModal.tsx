import React from 'react';
import {
  FlatList,
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Check, MapPin, X } from 'lucide-react-native';
import { MOGA_LOCATIONS } from '../constants/config';
import { Colors } from '../constants/theme';
import { useTheme } from '../hooks/useTheme';

interface LocationModalProps {
  visible: boolean;
  selectedLocation: string;
  onSelect: (location: string) => void;
  onClose: () => void;
}

export function LocationModal({
  visible,
  selectedLocation,
  onSelect,
  onClose,
}: LocationModalProps) {
  const { colors } = useTheme();

  return (
    <Modal visible={visible} animationType="slide" transparent onRequestClose={onClose}>
      <View style={styles.backdrop}>
        <View
          style={[
            styles.sheet,
            { backgroundColor: colors.surface, borderColor: colors.border },
          ]}
        >
          <View style={styles.header}>
            <View>
              <Text style={[styles.title, { color: colors.text }]}>Select Moga Area</Text>
              <Text style={[styles.subtitle, { color: colors.textMuted }]}>
                Filter nearby sample professionals
              </Text>
            </View>
            <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
              <X size={20} color={colors.text} />
            </TouchableOpacity>
          </View>

          <FlatList
            data={MOGA_LOCATIONS}
            keyExtractor={(item) => item}
            showsVerticalScrollIndicator={false}
            renderItem={({ item }) => {
              const active = item === selectedLocation;
              return (
                <TouchableOpacity
                  activeOpacity={0.75}
                  onPress={() => {
                    onSelect(item);
                    onClose();
                  }}
                  style={[
                    styles.row,
                    {
                      borderBottomColor: colors.borderSubtle,
                      backgroundColor: active ? colors.chipBg : 'transparent',
                    },
                  ]}
                >
                  <MapPin
                    size={16}
                    color={active ? Colors.primary : colors.textMuted}
                  />
                  <Text
                    style={[
                      styles.rowText,
                      {
                        color: active ? Colors.primary : colors.text,
                        fontWeight: active ? '700' : '500',
                      },
                    ]}
                  >
                    {item}
                  </Text>
                  {active && <Check size={17} color={Colors.primary} />}
                </TouchableOpacity>
              );
            }}
          />
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.45)',
    justifyContent: 'flex-end',
  },
  sheet: {
    maxHeight: '72%',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    borderTopWidth: 1,
    paddingBottom: 24,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
  },
  subtitle: {
    fontSize: 12,
    marginTop: 2,
  },
  closeBtn: {
    padding: 6,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderBottomWidth: 1,
  },
  rowText: {
    flex: 1,
    fontSize: 14,
  },
});

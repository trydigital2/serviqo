import React, { useState } from 'react';
import {
  Alert,
  FlatList,
  Modal,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft, CheckCircle2, MapPin, Plus, Trash2, X } from 'lucide-react-native';
import { Colors } from '../../constants/theme';
import { useApp } from '../../contexts/AppContext';

export default function AddressesScreen() {
  const router = useRouter();
  const { colors, customerProfile, addAddress, deleteAddress, setDefaultAddress } = useApp();

  const [modalVisible, setModalVisible] = useState(false);
  const [label, setLabel] = useState('Home');
  const [line1, setLine1] = useState('');
  const [area, setArea] = useState('Model Town, Moga');
  const [pincode, setPincode] = useState('142001');

  const handleAdd = async () => {
    if (!line1.trim()) {
      Alert.alert('Address Required', 'Enter house number or street details.');
      return;
    }
    await addAddress({
      label: label.trim() || 'Home',
      line1: line1.trim(),
      area: area.trim() || 'Moga, Punjab',
      city: 'Moga',
      state: 'Punjab',
      pincode: pincode.trim() || '142001',
      isDefault: customerProfile.addresses.length === 0,
    });
    setLine1('');
    setModalVisible(false);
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
        <Text style={[styles.title, { color: colors.text }]}>Saved Addresses</Text>
        <TouchableOpacity
          onPress={() => setModalVisible(true)}
          style={[styles.addBtn, { backgroundColor: Colors.primary }]}
        >
          <Plus size={18} color="#FFFFFF" />
        </TouchableOpacity>
      </View>

      <FlatList
        data={customerProfile.addresses}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <View
            style={[
              styles.card,
              {
                backgroundColor: colors.card,
                borderColor: item.isDefault ? Colors.primary : colors.border,
                borderWidth: item.isDefault ? 1.5 : 1,
              },
            ]}
          >
            <View style={{ flex: 1, gap: 3 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                <MapPin size={15} color={Colors.primary} />
                <Text style={[styles.label, { color: colors.text }]}>{item.label}</Text>
                {item.isDefault && (
                  <Text style={[styles.defaultTag, { color: Colors.primary }]}>Default</Text>
                )}
              </View>
              <Text style={[styles.addr, { color: colors.textSecondary }]}>{item.line1}</Text>
              <Text style={[styles.area, { color: colors.textMuted }]}>
                {item.area} • {item.pincode}
              </Text>
            </View>

            <View style={styles.actions}>
              {!item.isDefault && (
                <TouchableOpacity onPress={() => setDefaultAddress(item.id)} style={styles.iconBtn}>
                  <CheckCircle2 size={18} color={Colors.success} />
                </TouchableOpacity>
              )}
              <TouchableOpacity onPress={() => deleteAddress(item.id)} style={styles.iconBtn}>
                <Trash2 size={18} color={Colors.danger} />
              </TouchableOpacity>
            </View>
          </View>
        )}
      />

      <Modal visible={modalVisible} transparent animationType="slide" onRequestClose={() => setModalVisible(false)}>
        <View style={styles.backdrop}>
          <View style={[styles.sheet, { backgroundColor: colors.surface }]}>
            <View style={styles.modalHeader}>
              <Text style={[styles.modalTitle, { color: colors.text }]}>Add Address</Text>
              <TouchableOpacity onPress={() => setModalVisible(false)}>
                <X size={20} color={colors.text} />
              </TouchableOpacity>
            </View>
            <TextInput
              value={label}
              onChangeText={setLabel}
              placeholder="Label (Home, Office)"
              placeholderTextColor={colors.textMuted}
              style={[styles.input, { backgroundColor: colors.inputBg, color: colors.text }]}
            />
            <TextInput
              value={line1}
              onChangeText={setLine1}
              placeholder="House / Street / Landmark"
              placeholderTextColor={colors.textMuted}
              style={[styles.input, { backgroundColor: colors.inputBg, color: colors.text }]}
            />
            <TextInput
              value={area}
              onChangeText={setArea}
              placeholder="Area in Moga"
              placeholderTextColor={colors.textMuted}
              style={[styles.input, { backgroundColor: colors.inputBg, color: colors.text }]}
            />
            <TextInput
              value={pincode}
              onChangeText={setPincode}
              placeholder="Pincode"
              keyboardType="numeric"
              placeholderTextColor={colors.textMuted}
              style={[styles.input, { backgroundColor: colors.inputBg, color: colors.text }]}
            />
            <TouchableOpacity
              onPress={handleAdd}
              style={[styles.saveBtn, { backgroundColor: Colors.primary }]}
            >
              <Text style={styles.saveBtnText}>Save Address</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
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
  addBtn: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: { fontSize: 17, fontWeight: '800' },
  list: { padding: 16, gap: 10 },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    borderRadius: 16,
    padding: 14,
  },
  label: { fontSize: 15, fontWeight: '700' },
  defaultTag: { fontSize: 11, fontWeight: '800' },
  addr: { fontSize: 13 },
  area: { fontSize: 12 },
  actions: { flexDirection: 'row', gap: 6 },
  iconBtn: { padding: 6 },
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.5)',
    justifyContent: 'flex-end',
  },
  sheet: {
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 20,
    gap: 12,
    paddingBottom: 32,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  modalTitle: { fontSize: 18, fontWeight: '800' },
  input: {
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 14,
  },
  saveBtn: {
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: 'center',
    marginTop: 4,
  },
  saveBtnText: { color: '#FFFFFF', fontSize: 15, fontWeight: '800' },
});

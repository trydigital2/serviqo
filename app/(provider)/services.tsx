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
import { SafeAreaView } from 'react-native-safe-area-context';
import { Pencil, Plus, Trash2, X } from 'lucide-react-native';
import { Colors } from '../../constants/theme';
import { useApp } from '../../contexts/AppContext';
import { ProviderServiceItem } from '../../types';
import { formatINR } from '../../utils/format';

export default function ProviderServicesScreen() {
  const {
    colors,
    activeProvider,
    addProviderService,
    editProviderService,
    deleteProviderService,
  } = useApp();

  const services = activeProvider?.services ?? [];

  const [modalVisible, setModalVisible] = useState(false);
  const [editing, setEditing] = useState<ProviderServiceItem | null>(null);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [duration, setDuration] = useState('45');

  const openAdd = () => {
    setEditing(null);
    setName('');
    setDescription('');
    setPrice('');
    setDuration('45');
    setModalVisible(true);
  };

  const openEdit = (srv: ProviderServiceItem) => {
    setEditing(srv);
    setName(srv.name);
    setDescription(srv.description);
    setPrice(String(srv.price));
    setDuration(String(srv.durationMinutes));
    setModalVisible(true);
  };

  const handleSave = async () => {
    const numPrice = Number(price);
    const numDur = Number(duration) || 45;
    if (!name.trim() || Number.isNaN(numPrice) || numPrice <= 0) {
      Alert.alert('Invalid Details', 'Please enter a service name and valid ₹ price.');
      return;
    }

    if (editing) {
      await editProviderService({
        ...editing,
        name: name.trim(),
        description: description.trim() || 'Local service visit',
        price: numPrice,
        durationMinutes: numDur,
      });
    } else {
      await addProviderService({
        name: name.trim(),
        description: description.trim() || 'Local service visit',
        price: numPrice,
        durationMinutes: numDur,
      });
    }
    setModalVisible(false);
  };

  const handleDelete = (srv: ProviderServiceItem) => {
    Alert.alert('Delete Service?', `Remove "${srv.name}" from your sample catalog?`, [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: () => deleteProviderService(srv.id),
      },
    ]);
  };

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]} edges={['top']}>
      <View style={styles.header}>
        <View>
          <Text style={[styles.title, { color: colors.text }]}>Manage Services</Text>
          <Text style={[styles.subtitle, { color: colors.textMuted }]}>
            {services.length} services listed • saved locally
          </Text>
        </View>
        <TouchableOpacity
          onPress={openAdd}
          style={[styles.addBtn, { backgroundColor: Colors.primary }]}
        >
          <Plus size={18} color="#FFFFFF" />
          <Text style={styles.addBtnText}>Add</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={services}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <View
            style={[
              styles.card,
              { backgroundColor: colors.card, borderColor: colors.border },
            ]}
          >
            <View style={{ flex: 1, gap: 4 }}>
              <Text style={[styles.srvName, { color: colors.text }]}>{item.name}</Text>
              <Text style={[styles.srvDesc, { color: colors.textMuted }]}>{item.description}</Text>
              <Text style={[styles.srvMeta, { color: colors.textSecondary }]}>
                {formatINR(item.price)} • Est. {item.durationMinutes} mins
              </Text>
            </View>
            <View style={styles.iconActions}>
              <TouchableOpacity
                onPress={() => openEdit(item)}
                style={[styles.iconBtn, { backgroundColor: colors.inputBg }]}
              >
                <Pencil size={16} color={Colors.primary} />
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => handleDelete(item)}
                style={[styles.iconBtn, { backgroundColor: colors.inputBg }]}
              >
                <Trash2 size={16} color={Colors.danger} />
              </TouchableOpacity>
            </View>
          </View>
        )}
      />

      {/* Add/Edit Modal */}
      <Modal visible={modalVisible} animationType="slide" transparent onRequestClose={() => setModalVisible(false)}>
        <View style={styles.backdrop}>
          <View style={[styles.sheet, { backgroundColor: colors.surface }]}>
            <View style={styles.modalHeader}>
              <Text style={[styles.modalTitle, { color: colors.text }]}>
                {editing ? 'Edit Service' : 'Add New Service'}
              </Text>
              <TouchableOpacity onPress={() => setModalVisible(false)}>
                <X size={20} color={colors.text} />
              </TouchableOpacity>
            </View>

            <TextInput
              value={name}
              onChangeText={setName}
              placeholder="Service name (e.g. Fan Regulator Fix)"
              placeholderTextColor={colors.textMuted}
              style={[styles.input, { backgroundColor: colors.inputBg, color: colors.text }]}
            />
            <TextInput
              value={description}
              onChangeText={setDescription}
              placeholder="Short description"
              placeholderTextColor={colors.textMuted}
              style={[styles.input, { backgroundColor: colors.inputBg, color: colors.text }]}
            />
            <View style={{ flexDirection: 'row', gap: 10 }}>
              <TextInput
                value={price}
                onChangeText={setPrice}
                placeholder="Price (₹)"
                keyboardType="numeric"
                placeholderTextColor={colors.textMuted}
                style={[styles.input, { flex: 1, backgroundColor: colors.inputBg, color: colors.text }]}
              />
              <TextInput
                value={duration}
                onChangeText={setDuration}
                placeholder="Duration (mins)"
                keyboardType="numeric"
                placeholderTextColor={colors.textMuted}
                style={[styles.input, { flex: 1, backgroundColor: colors.inputBg, color: colors.text }]}
              />
            </View>

            <TouchableOpacity
              onPress={handleSave}
              style={[styles.saveBtn, { backgroundColor: Colors.primary }]}
            >
              <Text style={styles.saveBtnText}>
                {editing ? 'Update Service' : 'Save Service'}
              </Text>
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
    paddingTop: 8,
    paddingBottom: 12,
  },
  title: { fontSize: 22, fontWeight: '800' },
  subtitle: { fontSize: 13, marginTop: 2 },
  addBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 12,
  },
  addBtnText: { color: '#FFFFFF', fontSize: 13, fontWeight: '700' },
  list: { paddingHorizontal: 16, paddingBottom: 24, gap: 10 },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    borderRadius: 16,
    borderWidth: 1,
    padding: 14,
  },
  srvName: { fontSize: 15, fontWeight: '700' },
  srvDesc: { fontSize: 12, lineHeight: 17 },
  srvMeta: { fontSize: 13, fontWeight: '700', marginTop: 2 },
  iconActions: { flexDirection: 'row', gap: 8 },
  iconBtn: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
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
    marginBottom: 4,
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

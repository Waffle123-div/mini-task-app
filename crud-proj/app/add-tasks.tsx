import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';
import { useState } from 'react';
import { addTask } from '../lib/database';

const STATUS_OPTIONS = ['Pending', 'In Progress', 'Completed'];

export default function AddTaskScreen() {
  const db = useSQLiteContext();
  const router = useRouter();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState('Pending');

  const handleSave = async () => {
    if (!title.trim()) {
      Alert.alert('Validation', 'Please enter a task title.');
      return;
    }
    if (!description.trim()) {
      Alert.alert('Validation', 'Please enter a task description.');
      return;
    }

    await addTask(db, title.trim(), description.trim(), status);
    Alert.alert('Success', 'Task added successfully!', [
      { text: 'OK', onPress: () => router.back() },
    ]);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Task Title</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter task title"
        value={title}
        onChangeText={setTitle}
        placeholderTextColor="#95A5A6"
      />

      <Text style={styles.label}>Task Description</Text>
      <TextInput
        style={[styles.input, styles.textArea]}
        placeholder="Enter task description"
        value={description}
        onChangeText={setDescription}
        multiline
        numberOfLines={4}
        textAlignVertical="top"
        placeholderTextColor="#95A5A6"
      />

      <Text style={styles.label}>Status</Text>
      <View style={styles.statusContainer}>
        {STATUS_OPTIONS.map((option) => (
          <TouchableOpacity
            key={option}
            style={[
              styles.statusOption,
              status === option && styles.statusOptionActive,
            ]}
            onPress={() => setStatus(option)}
          >
            <Text
              style={[
                styles.statusOptionText,
                status === option && styles.statusOptionTextActive,
              ]}
            >
              {option}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
        <Text style={styles.saveButtonText}>Save Task</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FA',
    padding: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2C3E50',
    marginBottom: 8,
    marginTop: 16,
  },
  input: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 14,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#DFE6E9',
    color: '#2C3E50',
  },
  textArea: {
    height: 100,
  },
  statusContainer: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 4,
  },
  statusOption: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 10,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#DFE6E9',
    alignItems: 'center',
  },
  statusOptionActive: {
    backgroundColor: '#4A90D9',
    borderColor: '#4A90D9',
  },
  statusOptionText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#7F8C8D',
  },
  statusOptionTextActive: {
    color: '#fff',
  },
  saveButton: {
    backgroundColor: '#27AE60',
    paddingVertical: 16,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 30,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  saveButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

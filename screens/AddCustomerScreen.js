import React, { useState } from 'react';
import { TextInput, View, Text, TouchableOpacity, Alert, StyleSheet } from 'react-native';
import { createCustomer } from '../services/api';
import Input from '../components/Input';
import Button from '../components/Button';

const AddCustomerScreen = ({ navigation }) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');

  const handleAdd = async () => {
    if (!name || !phone) {
      Alert.alert('Error', 'Please fill in all required fields');
      return;
    }
    try {
      await createCustomer(name, phone);
      navigation.goBack();
    } catch (error) {
      Alert.alert('Error', 'Failed to add customer');
    }
  };

  return (
   <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backArrow}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Add customer</Text>
      </View>

      <View style={styles.content}>
        <View style={styles.inputWrapper}>
          <Text style={styles.label}>Customer name *</Text>
          <TextInput
            style={styles.input}
            placeholder="Input Your Customer's Name"
            placeholderTextColor="#888"
            value={name}
            onChangeText={setName}
          />
        </View>

        <View style={styles.inputWrapper}>
          <Text style={styles.label}>Phone *</Text>
          <TextInput
            style={styles.input}
            placeholder="Input Phone Number"
            placeholderTextColor="#888"
            value={phone}
            onChangeText={setPhone}
            keyboardType="phone-pad"
          />
        </View>

        <View style={styles.buttonContainer}>
          <Button title="Add" onPress={handleAdd} style={styles.addButton} />
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 55,
    paddingBottom: 5,
    paddingHorizontal: 25,
    backgroundColor: '#EF506B',
  },
  backArrow: {
    fontSize: 24,
    paddingBottom: 10,
    color: '#fff',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    marginLeft: 20,
  },
  inputWrapper: {
    marginBottom: 20,
  },
  content: {
    padding: 20,
    flex: 1,
  },
  label: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  input: {
    borderWidth: 2,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 15,
    fontSize: 16,
  },
  buttonContainer: {
    paddingTop: 10,
  },
  addButton: {
    backgroundColor: '#EF506B',
    paddingVertical: 16,
    borderRadius: 8,
  },
});

export default AddCustomerScreen;



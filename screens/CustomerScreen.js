import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { getCustomers, deleteCustomer } from '../services/api';

const CustomerScreen = ({ navigation }) => {
  const [customers, setCustomers] = useState([]);

  useEffect(() => {
    fetchCustomers();
  }, []);

  const fetchCustomers = async () => {
    try {
      const data = await getCustomers();
      setCustomers(data);
    } catch (error) {
      Alert.alert('Error', 'Failed to fetch customers');
    }
  };
  const renderCustomerCard = ({ item }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => { }}
    >
      <View style={styles.cardLeft}>
        <Text style={styles.customer}>Customer:
          <Text style={styles.customerName}> {item.name}</Text>
        </Text>
        <Text style={styles.customer}>
          Phone:
          <Text style={styles.customerPhone}> {item.phone}</Text>
        </Text>
        <Text style={styles.customer}>Total Money:
          <Text style={styles.customerMoney}> {item.totalMoney ? item.totalMoney.toLocaleString('vi-VN') : 0} ₫
          </Text>
        </Text>
      </View>
     <View style={styles.cardRight}>
        <Icon
          name="person"
          size={24}
          color="#FF2D55"
        />
        <Text style={styles.customerType}>
          Guest
        </Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerText}>Customer</Text>
      </View>
      <FlatList
        data={customers}
        renderItem={renderCustomerCard}
        keyExtractor={(item) => item._id || item.id}
        contentContainerStyle={styles.list}
      />
      <TouchableOpacity
        style={styles.floatingButton}
        onPress={() => navigation.navigate('AddCustomer')}
      >
        <Icon name="add" size={28} color="#fff" />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    paddingTop: 55,
    paddingBottom: 12,
    paddingHorizontal: 25,
    backgroundColor: '#EF506B',
  },
  headerText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },
  list: {
    padding: 16,
  },
  card: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    marginBottom: 12,
    borderRadius: 12,
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    borderWidth: 1,
    borderColor: '#f0f0f0',
  },
  cardLeft: {
    flex: 1,
  },
  cardRight: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingRight: 20,
  },
  customer: {
    color: '#666',
    marginBottom: 4,
  },
  customerName: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  customerPhone: {
    fontSize: 14,
    color: '#000',
    fontWeight: 'bold',
    marginBottom: 4,
  },
  customerMoney: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#EF506B',
  },
  customerType: {
    fontSize: 12,
    marginTop: 4,
    fontWeight: '600',
    color: '#FF2D55',
  },
  floatingButton: {
    position: 'absolute',
    right: 20,
    bottom: 20,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#EF506B',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#EF506B',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
});

export default CustomerScreen;



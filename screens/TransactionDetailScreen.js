import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';

const TransactionDetailScreen = ({ navigation, route }) => {
  const { transaction } = route.params || {};
  const services = transaction?.services || [];
  const priceBeforePromotion = transaction?.priceBeforePromotion || 0;
  const totalSpent = transaction?.totalSpent || 0;
  const discount = 0;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backArrow}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Transaction detail</Text>
        <TouchableOpacity>
          <Text style={styles.more}>⋮</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>General information</Text>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Transaction Code:</Text>
            <Text style={styles.infoValue}>{transaction?.id || 'N/A'}</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Customer:</Text>
            <Text style={styles.infoValue}>{transaction?.customer?.name || 'N/A'}</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Creation Time:</Text>
            <Text style={styles.infoValue}>
              {transaction?.createdAt ? new Date(transaction.createdAt).toLocaleString('vi-VN') : 'N/A'}
            </Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Services list</Text>
          {services.length > 0 ? (
            <>
              {services.map((service, index) => (
                <View key={index} style={styles.serviceItem}>
                  <View style={styles.serviceHeader}>
                    <Text style={styles.serviceName}>{service.name || 'Service'}</Text>
                    <Text style={styles.serviceQuantity}>x{service.quantity || 1}</Text>
                    <Text style={styles.serviceTotalPrice}>
                      {(Number(service.price || 0) * (service.quantity || 1)).toLocaleString('vi-VN')} ₫ 
                    </Text>
                  </View>
                </View>
              ))}
              <View style={styles.servicesTotalRow}>
                <Text style={styles.servicesTotalLabel}>Total</Text>
                <Text style={styles.servicesTotalValue}>
                  {Number(priceBeforePromotion).toLocaleString('vi-VN')} ₫
                </Text>
              </View>
            </>
          ) : (
            <Text style={styles.noData}>No Service</Text>
          )}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Cost</Text>
          <View style={styles.costRow}>
            <Text style={styles.costLabel}>Amount of money:</Text>
            <Text style={styles.costValue}>
              {Number(priceBeforePromotion).toLocaleString('vi-VN')} ₫
            </Text>
          </View>
          <View style={styles.costRow}>
            <Text style={styles.costLabel}>Discount:</Text>
            <Text style={styles.costValue}>
              -{Number(discount).toLocaleString('vi-VN')} ₫
            </Text>
          </View>
          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Total payment</Text>
            <Text style={styles.totalValue}>
              {Number(totalSpent).toLocaleString('vi-VN')} ₫
            </Text>
          </View>
        </View>
      </ScrollView>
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
    justifyContent: 'space-between',
    backgroundColor: '#FF2D55',
    paddingTop: 55,
    paddingBottom: 5,
    paddingHorizontal: 25,
  },
  backArrow: {
    fontSize: 32,
    color: '#fff',
    paddingBottom:10,
  },
  more: {
    fontSize: 28,
    color: '#fff',
    paddingBottom:10,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    paddingRight:80,
  },
  content: {
    flex: 1,
    padding: 16,
  },
  section: {
    backgroundColor: '#f9f9f9',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FF2D55',
    marginBottom: 12,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  infoLabel: {
    fontSize: 15,
    color: '#666',
  },
  infoValue: {
    fontSize: 15,
    color: '#333',
    fontWeight: 'bold',
  },
  serviceItem: {
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    paddingVertical: 10,
  },
  serviceHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  serviceName: {
    fontSize: 15,
    color: '#333',
    fontWeight: '500',
  },
  serviceTotalPrice: {
    fontSize: 15,
    color: '#333',
    fontWeight: '600',
  },
  serviceDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  serviceQuantity: {
    fontSize: 13,
    color: '#888',
  },
  servicePrice: {
    fontSize: 13,
    color: '#666',
  },
  servicesTotalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: '#ddd',
  },
  servicesTotalLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  servicesTotalValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FF2D55',
  },
  costRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  costLabel: {
    fontSize: 15,
    color: '#666',
  },
  costValue: {
    fontSize: 15,
    color: '#333',
    fontWeight: 'bold',
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 15,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#ddd',
  },
  totalLabel: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000',
  },
  totalValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FF2D55',
  },
  noData: {
    textAlign: 'center',
    color: '#999',
    padding: 20,
  },
});

export default TransactionDetailScreen;
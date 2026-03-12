import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { getTransactions } from '../services/api';

const TransactionScreen = ({ navigation }) => {
    const [transactions, setTransactions] = useState([]);

    useEffect(() => {
        fetchTransactions();
    }, []);

    const fetchTransactions = async () => {
        try {
            const data = await getTransactions();
            setTransactions(data);
        } catch (error) {
            Alert.alert('Error', 'Failed to fetch transactions');
        }
    };

    // Helper function to get customer name from different API response formats
    const getCustomerName = (item) => {
        // Try different possible field names
        if (item.customerId?.name) return item.customerId.name;
        if (item.customer?.name) return item.customer.name;
        if (item.customerName) return item.customerName;
        if (typeof item.customerId === 'string') return 'Customer';
        return 'Customer';
    };

    const renderTransactionItem = ({ item }) => (
        <TouchableOpacity
            style={styles.card}
            onPress={() => navigation.navigate('TransactionDetail', { transaction: item })}
        >
            <View style={styles.cardLeft}>
                <Text style={styles.transactionCode}>
                    {item.id.toUpperCase()} - {new Date(item.createdAt).toLocaleDateString('vi-VN')}
                    {item.status === 'cancelled' && (
                        <Text style={styles.cancelledBadge}> - Cancelled</Text>
                    )}
                </Text>
                {item.services?.map((service, index) => (
                    <Text key={index} style={styles.servicesList}>
                         - {service.name}
                    </Text>
                ))}
                <Text style={styles.customerName}>
                    Customer: {getCustomerName(item)}
                </Text>
            </View>
            <View style={styles.cardRight}>
                <Text style={styles.price}>
                    {item.totalSpent?.toLocaleString('vi-VN') || 0} ₫
                </Text>
            </View>
        </TouchableOpacity>
    );

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.headerText}>Transaction</Text>
            </View>
            <FlatList
                data={transactions}
                renderItem={renderTransactionItem}
                keyExtractor={(item) => item._id || item.id}
                contentContainerStyle={styles.list}
            />
            <TouchableOpacity
                style={styles.floatingButton}
                onPress={() => { }}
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
        paddingBottom: 10,
        paddingLeft: 20,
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
        alignItems: 'flex-end',
        justifyContent: 'center',
    },
    transactionCode: {
        fontSize: 12,
        fontWeight: 'bold',
        color: '#000',
        marginBottom: 4,
    },
    cancelledBadge: {
        fontSize: 12,
        color: 'red',
        fontWeight: '600',
        marginBottom: 4,
    },
    servicesList: {
        fontSize: 14,
        marginBottom: 4,
    },
    customerName: {
        fontSize: 14,
        color: '#666',
    },
    price: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#EF506B',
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

export default TransactionScreen;

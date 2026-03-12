import React from 'react';
import { View, Text, Alert, StyleSheet } from 'react-native';
import { removeToken } from '../utils/storage';
import Button from '../components/Button';

const SettingScreen = ({ navigation }) => {
  const handleLogout = async () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'CANCEL', style: 'cancel' },
        {
          text: 'LOGOUT',
          style: 'destructive',
          onPress: async () => {
            await removeToken();
            navigation.replace('Login');
          },
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerText}>Setting</Text>
      </View>
      <View style={styles.content}>
        <Button 
          title="Logout" 
          onPress={handleLogout} 
          style={styles.logoutButton}
          textStyle={styles.logoutButtonText}
        />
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
    paddingTop:60,
    paddingBottom:15,
    paddingHorizontal:30,
    backgroundColor: '#EF506B',
  },
  headerText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },
  content: {
    flex: 1,
    padding: 20,
  },
  logoutButton: {
    backgroundColor: '#EF506B',
    paddingVertical: 16,
    paddingHorizontal: 60,
    borderRadius: 8,
  },
  logoutButtonText: {
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default SettingScreen;



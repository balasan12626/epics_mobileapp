import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
  useColorScheme,
} from 'react-native';
import { Save, User, Phone, Calendar } from 'lucide-react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface Props {
  qrData: string | null;
  onComplete: () => void;
}

interface UserData {
  name: string;
  age: string;
  mobile: string;
  alternativeMobile: string;
  qrData: string;
  registrationDate: string;
}

export default function UserDataForm({ qrData, onComplete }: Props) {
  const colorScheme = useColorScheme();
  const [userData, setUserData] = useState<UserData>({
    name: '',
    age: '',
    mobile: '',
    alternativeMobile: '',
    qrData: qrData || '',
    registrationDate: new Date().toISOString(),
  });
  const [loading, setLoading] = useState(false);

  const validateForm = () => {
    if (!userData.name.trim()) {
      Alert.alert('Validation Error', 'Please enter your name');
      return false;
    }
    if (!userData.age.trim() || isNaN(Number(userData.age))) {
      Alert.alert('Validation Error', 'Please enter a valid age');
      return false;
    }
    if (!userData.mobile.trim()) {
      Alert.alert('Validation Error', 'Please enter your mobile number');
      return false;
    }
    if (userData.mobile.length < 10) {
      Alert.alert('Validation Error', 'Mobile number must be at least 10 digits');
      return false;
    }
    return true;
  };

  const saveUserData = async () => {
    if (!validateForm()) return;

    setLoading(true);
    try {
      // Save to AsyncStorage
      await AsyncStorage.setItem('userProfile', JSON.stringify({
        ...userData,
        registrationDate: userData.registrationDate,
      }));

      // Here you would typically save to your backend/cloud
      // For now, we'll simulate a network request
      await new Promise(resolve => setTimeout(resolve, 1500));

      Alert.alert(
        'Success',
        'User data saved successfully!',
        [{ text: 'OK', onPress: onComplete }]
      );
    } catch (error) {
      console.error('Save failed:', error);
      Alert.alert('Error', 'Failed to save user data. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const styles = createStyles(colorScheme === 'dark');

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        {qrData && (
          <View style={styles.qrDataContainer}>
            <Text style={styles.qrDataLabel}>QR Code Data:</Text>
            <Text style={styles.qrDataText}>{qrData}</Text>
          </View>
        )}

        <View style={styles.form}>
          <View style={styles.field}>
            <View style={styles.labelRow}>
              <User size={16} color={colorScheme === 'dark' ? '#9CA3AF' : '#6B7280'} />
              <Text style={styles.label}>Full Name *</Text>
            </View>
            <TextInput
              style={styles.input}
              value={userData.name}
              onChangeText={(text) => setUserData(prev => ({ ...prev, name: text }))}
              placeholder="Enter your full name"
              placeholderTextColor={colorScheme === 'dark' ? '#6B7280' : '#9CA3AF'}
              autoCapitalize="words"
            />
          </View>

          <View style={styles.field}>
            <View style={styles.labelRow}>
              <Calendar size={16} color={colorScheme === 'dark' ? '#9CA3AF' : '#6B7280'} />
              <Text style={styles.label}>Age *</Text>
            </View>
            <TextInput
              style={styles.input}
              value={userData.age}
              onChangeText={(text) => setUserData(prev => ({ ...prev, age: text }))}
              placeholder="Enter your age"
              placeholderTextColor={colorScheme === 'dark' ? '#6B7280' : '#9CA3AF'}
              keyboardType="numeric"
              maxLength={3}
            />
          </View>

          <View style={styles.field}>
            <View style={styles.labelRow}>
              <Phone size={16} color={colorScheme === 'dark' ? '#9CA3AF' : '#6B7280'} />
              <Text style={styles.label}>Mobile Number *</Text>
            </View>
            <TextInput
              style={styles.input}
              value={userData.mobile}
              onChangeText={(text) => setUserData(prev => ({ ...prev, mobile: text }))}
              placeholder="Enter mobile number"
              placeholderTextColor={colorScheme === 'dark' ? '#6B7280' : '#9CA3AF'}
              keyboardType="phone-pad"
              maxLength={15}
            />
          </View>

          <View style={styles.field}>
            <View style={styles.labelRow}>
              <Phone size={16} color={colorScheme === 'dark' ? '#9CA3AF' : '#6B7280'} />
              <Text style={styles.label}>Alternative Mobile</Text>
            </View>
            <TextInput
              style={styles.input}
              value={userData.alternativeMobile}
              onChangeText={(text) => setUserData(prev => ({ ...prev, alternativeMobile: text }))}
              placeholder="Enter alternative mobile (optional)"
              placeholderTextColor={colorScheme === 'dark' ? '#6B7280' : '#9CA3AF'}
              keyboardType="phone-pad"
              maxLength={15}
            />
          </View>

          <TouchableOpacity
            style={[styles.saveButton, loading && styles.saveButtonDisabled]}
            onPress={saveUserData}
            disabled={loading}
          >
            <Save size={20} color="#FFFFFF" />
            <Text style={styles.saveButtonText}>
              {loading ? 'Saving...' : 'Save User Data'}
            </Text>
          </TouchableOpacity>

          <Text style={styles.requiredText}>* Required fields</Text>
        </View>
      </View>
    </ScrollView>
  );
}

const createStyles = (isDark: boolean) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: isDark ? '#111827' : '#F9FAFB',
  },
  content: {
    padding: 20,
  },
  qrDataContainer: {
    backgroundColor: isDark ? '#1F2937' : '#FFFFFF',
    padding: 16,
    borderRadius: 12,
    marginBottom: 20,
    borderLeftWidth: 4,
    borderLeftColor: '#2563EB',
  },
  qrDataLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: isDark ? '#D1D5DB' : '#374151',
    marginBottom: 4,
  },
  qrDataText: {
    fontSize: 14,
    color: isDark ? '#9CA3AF' : '#6B7280',
    fontFamily: 'monospace',
  },
  form: {
    backgroundColor: isDark ? '#1F2937' : '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  field: {
    marginBottom: 20,
  },
  labelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: isDark ? '#D1D5DB' : '#374151',
    marginLeft: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: isDark ? '#4B5563' : '#D1D5DB',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    color: isDark ? '#FFFFFF' : '#111827',
    backgroundColor: isDark ? '#374151' : '#FFFFFF',
  },
  saveButton: {
    backgroundColor: '#2563EB',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    borderRadius: 12,
    marginTop: 20,
  },
  saveButtonDisabled: {
    opacity: 0.6,
  },
  saveButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
  requiredText: {
    fontSize: 12,
    color: isDark ? '#9CA3AF' : '#6B7280',
    textAlign: 'center',
    marginTop: 12,
  },
});
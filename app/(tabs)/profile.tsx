import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
  useColorScheme,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView } from 'react-native-safe-area-context';
import { User, Phone, Calendar, Save } from 'lucide-react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface UserProfile {
  name: string;
  age: string;
  mobile: string;
  alternativeMobile: string;
  registrationDate: string;
}

export default function Profile() {
  const colorScheme = useColorScheme();
  const [profile, setProfile] = useState<UserProfile>({
    name: '',
    age: '',
    mobile: '',
    alternativeMobile: '',
    registrationDate: '',
  });
  const [editing, setEditing] = useState(false);

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    try {
      const saved = await AsyncStorage.getItem('userProfile');
      if (saved) {
        setProfile(JSON.parse(saved));
      }
    } catch (error) {
      console.error('Error loading profile:', error);
    }
  };

  const saveProfile = async () => {
    try {
      await AsyncStorage.setItem('userProfile', JSON.stringify(profile));
      setEditing(false);
      Alert.alert('Success', 'Profile saved successfully');
    } catch (error) {
      console.error('Error saving profile:', error);
      Alert.alert('Error', 'Failed to save profile');
    }
  };

  const styles = createStyles(colorScheme === 'dark');

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style={colorScheme === 'dark' ? 'light' : 'dark'} />
      
      <View style={styles.header}>
        <Text style={styles.title}>Profile</Text>
        <TouchableOpacity
          style={styles.editButton}
          onPress={() => editing ? saveProfile() : setEditing(true)}
        >
          {editing ? (
            <Save size={24} color="#FFFFFF" />
          ) : (
            <Text style={styles.editText}>Edit</Text>
          )}
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content}>
        <View style={styles.profileCard}>
          <View style={styles.avatarContainer}>
            <User size={60} color={colorScheme === 'dark' ? '#60A5FA' : '#2563EB'} />
          </View>

          <View style={styles.field}>
            <Text style={styles.label}>Full Name</Text>
            <TextInput
              style={[styles.input, !editing && styles.readOnly]}
              value={profile.name}
              onChangeText={(text) => setProfile(prev => ({ ...prev, name: text }))}
              editable={editing}
              placeholder="Enter your full name"
              placeholderTextColor={colorScheme === 'dark' ? '#6B7280' : '#9CA3AF'}
            />
          </View>

          <View style={styles.field}>
            <Text style={styles.label}>Age</Text>
            <TextInput
              style={[styles.input, !editing && styles.readOnly]}
              value={profile.age}
              onChangeText={(text) => setProfile(prev => ({ ...prev, age: text }))}
              editable={editing}
              placeholder="Enter your age"
              placeholderTextColor={colorScheme === 'dark' ? '#6B7280' : '#9CA3AF'}
              keyboardType="numeric"
            />
          </View>

          <View style={styles.field}>
            <View style={styles.labelRow}>
              <Phone size={16} color={colorScheme === 'dark' ? '#9CA3AF' : '#6B7280'} />
              <Text style={styles.label}>Mobile Number</Text>
            </View>
            <TextInput
              style={[styles.input, !editing && styles.readOnly]}
              value={profile.mobile}
              onChangeText={(text) => setProfile(prev => ({ ...prev, mobile: text }))}
              editable={editing}
              placeholder="Enter mobile number"
              placeholderTextColor={colorScheme === 'dark' ? '#6B7280' : '#9CA3AF'}
              keyboardType="phone-pad"
            />
          </View>

          <View style={styles.field}>
            <View style={styles.labelRow}>
              <Phone size={16} color={colorScheme === 'dark' ? '#9CA3AF' : '#6B7280'} />
              <Text style={styles.label}>Alternative Mobile</Text>
            </View>
            <TextInput
              style={[styles.input, !editing && styles.readOnly]}
              value={profile.alternativeMobile}
              onChangeText={(text) => setProfile(prev => ({ ...prev, alternativeMobile: text }))}
              editable={editing}
              placeholder="Enter alternative mobile"
              placeholderTextColor={colorScheme === 'dark' ? '#6B7280' : '#9CA3AF'}
              keyboardType="phone-pad"
            />
          </View>

          <View style={styles.field}>
            <View style={styles.labelRow}>
              <Calendar size={16} color={colorScheme === 'dark' ? '#9CA3AF' : '#6B7280'} />
              <Text style={styles.label}>Registration Date</Text>
            </View>
            <Text style={[styles.input, styles.readOnly]}>
              {profile.registrationDate || 'Not set'}
            </Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const createStyles = (isDark: boolean) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: isDark ? '#111827' : '#F9FAFB',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    paddingBottom: 10,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: isDark ? '#FFFFFF' : '#111827',
  },
  editButton: {
    backgroundColor: '#2563EB',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
    minWidth: 60,
    alignItems: 'center',
  },
  editText: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
  content: {
    flex: 1,
    padding: 20,
  },
  profileCard: {
    backgroundColor: isDark ? '#1F2937' : '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  avatarContainer: {
    alignItems: 'center',
    marginBottom: 30,
    padding: 20,
    backgroundColor: isDark ? '#374151' : '#F3F4F6',
    borderRadius: 50,
    alignSelf: 'center',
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
  readOnly: {
    backgroundColor: isDark ? '#1F2937' : '#F9FAFB',
    borderColor: isDark ? '#374151' : '#E5E7EB',
    color: isDark ? '#9CA3AF' : '#6B7280',
  },
});
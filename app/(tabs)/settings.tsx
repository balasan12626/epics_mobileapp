import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Switch,
  Alert,
  useColorScheme,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView } from 'react-native-safe-area-context';
import { 
  Moon, 
  Sun, 
  Bluetooth, 
  Wifi, 
  MapPin, 
  Bell, 
  Shield,
  Info,
  ChevronRight 
} from 'lucide-react-native';

export default function Settings() {
  const colorScheme = useColorScheme();
  const [settings, setSettings] = useState({
    darkMode: colorScheme === 'dark',
    notifications: true,
    bluetooth: true,
    wifi: true,
    location: true,
    autoSync: true,
  });

  const toggleSetting = (key: keyof typeof settings) => {
    setSettings(prev => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const showInfo = (title: string, message: string) => {
    Alert.alert(title, message);
  };

  const styles = createStyles(colorScheme === 'dark');

  const SettingRow = ({ 
    icon, 
    title, 
    subtitle, 
    value, 
    onToggle, 
    hasSwitch = true,
    onPress 
  }: any) => (
    <TouchableOpacity 
      style={styles.settingRow} 
      onPress={onPress || (() => hasSwitch && onToggle?.())}
      activeOpacity={0.7}
    >
      <View style={styles.settingLeft}>
        {icon}
        <View style={styles.settingContent}>
          <Text style={styles.settingTitle}>{title}</Text>
          {subtitle && <Text style={styles.settingSubtitle}>{subtitle}</Text>}
        </View>
      </View>
      
      <View style={styles.settingRight}>
        {hasSwitch ? (
          <Switch
            value={value}
            onValueChange={onToggle}
            trackColor={{ false: '#D1D5DB', true: '#3B82F6' }}
            thumbColor={value ? '#FFFFFF' : '#F3F4F6'}
          />
        ) : (
          <ChevronRight size={20} color={colorScheme === 'dark' ? '#9CA3AF' : '#6B7280'} />
        )}
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style={colorScheme === 'dark' ? 'light' : 'dark'} />
      
      <View style={styles.header}>
        <Text style={styles.title}>Settings</Text>
      </View>

      <ScrollView style={styles.content}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Appearance</Text>
          <View style={styles.sectionContent}>
            <SettingRow
              icon={settings.darkMode ? 
                <Moon size={20} color="#60A5FA" /> : 
                <Sun size={20} color="#F59E0B" />
              }
              title="Dark Mode"
              subtitle="Switch between light and dark themes"
              value={settings.darkMode}
              onToggle={() => toggleSetting('darkMode')}
            />
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Connectivity</Text>
          <View style={styles.sectionContent}>
            <SettingRow
              icon={<Bluetooth size={20} color="#2563EB" />}
              title="Bluetooth"
              subtitle="Connect to health devices"
              value={settings.bluetooth}
              onToggle={() => toggleSetting('bluetooth')}
            />
            
            <SettingRow
              icon={<Wifi size={20} color="#059669" />}
              title="WiFi Sync"
              subtitle="Sync data over WiFi"
              value={settings.wifi}
              onToggle={() => toggleSetting('wifi')}
            />
            
            <SettingRow
              icon={<MapPin size={20} color="#DC2626" />}
              title="Location Services"
              subtitle="Allow location access"
              value={settings.location}
              onToggle={() => toggleSetting('location')}
            />
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Notifications</Text>
          <View style={styles.sectionContent}>
            <SettingRow
              icon={<Bell size={20} color="#F59E0B" />}
              title="Push Notifications"
              subtitle="Receive health alerts and updates"
              value={settings.notifications}
              onToggle={() => toggleSetting('notifications')}
            />
            
            <SettingRow
              icon={<Shield size={20} color="#10B981" />}
              title="Auto Sync"
              subtitle="Automatically sync health data"
              value={settings.autoSync}
              onToggle={() => toggleSetting('autoSync')}
            />
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>About</Text>
          <View style={styles.sectionContent}>
            <SettingRow
              icon={<Info size={20} color="#6B7280" />}
              title="App Information"
              subtitle="Version 1.0.0"
              hasSwitch={false}
              onPress={() => showInfo(
                'Health Monitor App',
                'Version 1.0.0\n\nA comprehensive health monitoring application with QR scanning, device connectivity, and cloud sync capabilities.'
              )}
            />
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
    padding: 20,
    paddingBottom: 10,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: isDark ? '#FFFFFF' : '#111827',
  },
  content: {
    flex: 1,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: isDark ? '#9CA3AF' : '#6B7280',
    paddingHorizontal: 20,
    paddingBottom: 8,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  sectionContent: {
    backgroundColor: isDark ? '#1F2937' : '#FFFFFF',
    marginHorizontal: 20,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: isDark ? '#374151' : '#E5E7EB',
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  settingContent: {
    marginLeft: 12,
    flex: 1,
  },
  settingTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: isDark ? '#FFFFFF' : '#111827',
    marginBottom: 2,
  },
  settingSubtitle: {
    fontSize: 14,
    color: isDark ? '#9CA3AF' : '#6B7280',
  },
  settingRight: {
    marginLeft: 16,
  },
});
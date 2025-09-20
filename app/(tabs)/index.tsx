import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  useColorScheme,
  RefreshControl,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView } from 'react-native-safe-area-context';
import ConnectionStatus from '@/components/ConnectionStatus';
import HealthMetrics from '@/components/HealthMetrics';
import LocationInfo from '@/components/LocationInfo';

export default function Dashboard() {
  const colorScheme = useColorScheme();
  const [refreshing, setRefreshing] = useState(false);
  const [healthData, setHealthData] = useState({
    heartRate: 72,
    spo2: 98,
    temperature: 36.5,
    lastUpdated: new Date(),
  });

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    // Simulate data refresh
    setTimeout(() => {
      setHealthData(prev => ({
        ...prev,
        heartRate: Math.floor(Math.random() * 40) + 60,
        spo2: Math.floor(Math.random() * 5) + 95,
        temperature: Math.round((Math.random() * 2 + 36) * 10) / 10,
        lastUpdated: new Date(),
      }));
      setRefreshing(false);
    }, 2000);
  }, []);

  const styles = createStyles(colorScheme === 'dark');

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style={colorScheme === 'dark' ? 'light' : 'dark'} />
      
      <ScrollView
        style={styles.scrollView}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        <View style={styles.header}>
          <Text style={styles.title}>Health Dashboard</Text>
          <Text style={styles.subtitle}>
            Last updated: {healthData.lastUpdated.toLocaleTimeString()}
          </Text>
        </View>

        <ConnectionStatus />
        <HealthMetrics data={healthData} />
        <LocationInfo />
      </ScrollView>
    </SafeAreaView>
  );
}

const createStyles = (isDark: boolean) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: isDark ? '#111827' : '#F9FAFB',
  },
  scrollView: {
    flex: 1,
  },
  header: {
    padding: 20,
    paddingBottom: 10,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: isDark ? '#FFFFFF' : '#111827',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    color: isDark ? '#9CA3AF' : '#6B7280',
  },
});
import React from 'react';
import { View, Text, StyleSheet, useColorScheme } from 'react-native';
import { Heart, Thermometer, Activity } from 'lucide-react-native';

interface HealthData {
  heartRate: number;
  spo2: number;
  temperature: number;
  lastUpdated: Date;
}

interface Props {
  data: HealthData;
}

export default function HealthMetrics({ data }: Props) {
  const colorScheme = useColorScheme();
  
  const getHeartRateStatus = (hr: number) => {
    if (hr < 60) return { status: 'Low', color: '#EF4444' };
    if (hr > 100) return { status: 'High', color: '#EF4444' };
    return { status: 'Normal', color: '#10B981' };
  };

  const getSpo2Status = (spo2: number) => {
    if (spo2 < 95) return { status: 'Low', color: '#EF4444' };
    if (spo2 >= 98) return { status: 'Excellent', color: '#10B981' };
    return { status: 'Good', color: '#F59E0B' };
  };

  const getTempStatus = (temp: number) => {
    if (temp < 36) return { status: 'Low', color: '#3B82F6' };
    if (temp > 37.5) return { status: 'High', color: '#EF4444' };
    return { status: 'Normal', color: '#10B981' };
  };

  const heartRateStatus = getHeartRateStatus(data.heartRate);
  const spo2Status = getSpo2Status(data.spo2);
  const tempStatus = getTempStatus(data.temperature);

  const styles = createStyles(colorScheme === 'dark');

  const MetricCard = ({ icon, title, value, unit, status, color }: any) => (
    <View style={styles.metricCard}>
      <View style={styles.metricHeader}>
        <View style={[styles.iconContainer, { backgroundColor: color + '20' }]}>
          {React.cloneElement(icon, { color })}
        </View>
        <Text style={styles.metricTitle}>{title}</Text>
      </View>
      
      <View style={styles.metricContent}>
        <Text style={styles.metricValue}>{value}</Text>
        <Text style={styles.metricUnit}>{unit}</Text>
      </View>
      
      <View style={[styles.statusBadge, { backgroundColor: color + '20' }]}>
        <Text style={[styles.statusText, { color }]}>{status}</Text>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Health Metrics</Text>
      
      <View style={styles.metricsGrid}>
        <MetricCard
          icon={<Heart size={24} />}
          title="Heart Rate"
          value={data.heartRate}
          unit="BPM"
          status={heartRateStatus.status}
          color={heartRateStatus.color}
        />
        
        <MetricCard
          icon={<Activity size={24} />}
          title="SpO2"
          value={data.spo2}
          unit="%"
          status={spo2Status.status}
          color={spo2Status.color}
        />
        
        <MetricCard
          icon={<Thermometer size={24} />}
          title="Temperature"
          value={data.temperature}
          unit="°C"
          status={tempStatus.status}
          color={tempStatus.color}
        />
      </View>
    </View>
  );
}

const createStyles = (isDark: boolean) => StyleSheet.create({
  container: {
    backgroundColor: isDark ? '#1F2937' : '#FFFFFF',
    margin: 20,
    marginTop: 0,
    padding: 20,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: isDark ? '#FFFFFF' : '#111827',
    marginBottom: 16,
  },
  metricsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  metricCard: {
    flex: 1,
    backgroundColor: isDark ? '#374151' : '#F9FAFB',
    padding: 16,
    borderRadius: 12,
    marginHorizontal: 4,
  },
  metricHeader: {
    alignItems: 'center',
    marginBottom: 12,
  },
  iconContainer: {
    padding: 8,
    borderRadius: 8,
    marginBottom: 8,
  },
  metricTitle: {
    fontSize: 12,
    color: isDark ? '#9CA3AF' : '#6B7280',
    textAlign: 'center',
  },
  metricContent: {
    alignItems: 'center',
    marginBottom: 12,
  },
  metricValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: isDark ? '#FFFFFF' : '#111827',
  },
  metricUnit: {
    fontSize: 12,
    color: isDark ? '#9CA3AF' : '#6B7280',
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    alignSelf: 'center',
  },
  statusText: {
    fontSize: 10,
    fontWeight: '600',
    textAlign: 'center',
  },
});
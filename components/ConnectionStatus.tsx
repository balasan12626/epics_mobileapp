import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, useColorScheme } from 'react-native';
import { Wifi, Bluetooth, Smartphone } from 'lucide-react-native';
import * as Network from 'expo-network';

interface ConnectionState {
  network: 'strong' | 'good' | 'weak' | 'none';
  bluetooth: 'connected' | 'disconnected' | 'scanning';
  wifi: 'strong' | 'good' | 'weak' | 'none';
}

export default function ConnectionStatus() {
  const colorScheme = useColorScheme();
  const [connections, setConnections] = useState<ConnectionState>({
    network: 'good',
    bluetooth: 'connected',
    wifi: 'strong',
  });

  useEffect(() => {
    checkNetworkStatus();
    
    const interval = setInterval(() => {
      checkNetworkStatus();
      // Simulate bluetooth status changes
      setConnections(prev => ({
        ...prev,
        bluetooth: Math.random() > 0.3 ? 'connected' : 'scanning',
      }));
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const checkNetworkStatus = async () => {
    try {
      const networkState = await Network.getNetworkStateAsync();
      
      setConnections(prev => ({
        ...prev,
        network: networkState.isConnected 
          ? (networkState.type === Network.NetworkStateType.WIFI ? 'strong' : 'good')
          : 'none',
        wifi: networkState.type === Network.NetworkStateType.WIFI ? 'strong' : 'none',
      }));
    } catch (error) {
      console.error('Network check failed:', error);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'strong':
      case 'connected':
        return '#10B981';
      case 'good':
      case 'scanning':
        return '#F59E0B';
      case 'weak':
        return '#EF4444';
      default:
        return '#6B7280';
    }
  };

  const getStatusText = (type: string, status: string) => {
    if (type === 'bluetooth') {
      return status === 'connected' ? 'Connected' : status === 'scanning' ? 'Scanning' : 'Disconnected';
    }
    
    switch (status) {
      case 'strong': return 'Strong';
      case 'good': return 'Good';
      case 'weak': return 'Weak';
      default: return 'None';
    }
  };

  const styles = createStyles(colorScheme === 'dark');

  const ConnectionItem = ({ icon, label, status, type }: any) => (
    <View style={styles.connectionItem}>
      <View style={styles.connectionIcon}>
        {icon}
      </View>
      <Text style={styles.connectionLabel}>{label}</Text>
      <View style={[styles.statusIndicator, { backgroundColor: getStatusColor(status) }]} />
      <Text style={[styles.statusText, { color: getStatusColor(status) }]}>
        {getStatusText(type, status)}
      </Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Connection Status</Text>
      
      <View style={styles.connectionsGrid}>
        <ConnectionItem
          icon={<Smartphone size={20} color={colorScheme === 'dark' ? '#60A5FA' : '#2563EB'} />}
          label="Network"
          status={connections.network}
          type="network"
        />
        
        <ConnectionItem
          icon={<Bluetooth size={20} color={colorScheme === 'dark' ? '#60A5FA' : '#2563EB'} />}
          label="Bluetooth"
          status={connections.bluetooth}
          type="bluetooth"
        />
        
        <ConnectionItem
          icon={<Wifi size={20} color={colorScheme === 'dark' ? '#60A5FA' : '#2563EB'} />}
          label="WiFi"
          status={connections.wifi}
          type="wifi"
        />
      </View>
    </View>
  );
}

const createStyles = (isDark: boolean) => StyleSheet.create({
  container: {
    backgroundColor: isDark ? '#1F2937' : '#FFFFFF',
    margin: 20,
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
  connectionsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  connectionItem: {
    alignItems: 'center',
    flex: 1,
  },
  connectionIcon: {
    padding: 12,
    backgroundColor: isDark ? '#374151' : '#F3F4F6',
    borderRadius: 12,
    marginBottom: 8,
  },
  connectionLabel: {
    fontSize: 12,
    color: isDark ? '#9CA3AF' : '#6B7280',
    marginBottom: 4,
  },
  statusIndicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginBottom: 4,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '500',
  },
});
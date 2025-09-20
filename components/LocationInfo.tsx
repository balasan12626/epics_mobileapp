import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert, useColorScheme } from 'react-native';
import { MapPin, Navigation, RefreshCw } from 'lucide-react-native';
import * as Location from 'expo-location';

interface LocationData {
  latitude: number;
  longitude: number;
  address: string;
  accuracy: number;
  timestamp: Date;
}

export default function LocationInfo() {
  const colorScheme = useColorScheme();
  const [location, setLocation] = useState<LocationData | null>(null);
  const [loading, setLoading] = useState(false);
  const [permission, setPermission] = useState<Location.LocationPermissionResponse | null>(null);

  useEffect(() => {
    requestPermission();
  }, []);

  const requestPermission = async () => {
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      setPermission({ status } as Location.LocationPermissionResponse);
      
      if (status === 'granted') {
        getCurrentLocation();
      }
    } catch (error) {
      console.error('Permission request failed:', error);
    }
  };

  const getCurrentLocation = async () => {
    if (!permission || permission.status !== 'granted') {
      Alert.alert('Permission Required', 'Location permission is required to get your current location.');
      return;
    }

    setLoading(true);
    try {
      const result = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.High,
      });

      const address = await Location.reverseGeocodeAsync({
        latitude: result.coords.latitude,
        longitude: result.coords.longitude,
      });

      const addressString = address[0] 
        ? `${address[0].street || ''} ${address[0].city || ''}, ${address[0].region || ''}`
        : 'Address not available';

      setLocation({
        latitude: result.coords.latitude,
        longitude: result.coords.longitude,
        address: addressString,
        accuracy: result.coords.accuracy || 0,
        timestamp: new Date(result.timestamp),
      });
    } catch (error) {
      console.error('Location fetch failed:', error);
      Alert.alert('Error', 'Failed to get location. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const styles = createStyles(colorScheme === 'dark');

  if (!permission) {
    return null;
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Location Information</Text>
        <TouchableOpacity
          style={[styles.refreshButton, loading && styles.refreshButtonDisabled]}
          onPress={getCurrentLocation}
          disabled={loading}
        >
          <RefreshCw 
            size={18} 
            color="#FFFFFF" 
            style={[loading && styles.spinning]}
          />
        </TouchableOpacity>
      </View>

      {permission.status !== 'granted' ? (
        <View style={styles.permissionContainer}>
          <MapPin size={48} color={colorScheme === 'dark' ? '#6B7280' : '#9CA3AF'} />
          <Text style={styles.permissionText}>Location permission required</Text>
          <TouchableOpacity style={styles.permissionButton} onPress={requestPermission}>
            <Text style={styles.permissionButtonText}>Grant Permission</Text>
          </TouchableOpacity>
        </View>
      ) : location ? (
        <View style={styles.locationContent}>
          <View style={styles.locationRow}>
            <View style={styles.locationIcon}>
              <MapPin size={20} color={colorScheme === 'dark' ? '#60A5FA' : '#2563EB'} />
            </View>
            <View style={styles.locationDetails}>
              <Text style={styles.locationLabel}>Current Address</Text>
              <Text style={styles.locationValue}>{location.address}</Text>
            </View>
          </View>

          <View style={styles.coordinatesRow}>
            <View style={styles.coordinate}>
              <Text style={styles.coordinateLabel}>Latitude</Text>
              <Text style={styles.coordinateValue}>
                {location.latitude.toFixed(6)}°
              </Text>
            </View>
            
            <View style={styles.coordinate}>
              <Text style={styles.coordinateLabel}>Longitude</Text>
              <Text style={styles.coordinateValue}>
                {location.longitude.toFixed(6)}°
              </Text>
            </View>
          </View>

          <View style={styles.metaInfo}>
            <Text style={styles.metaText}>
              Accuracy: {Math.round(location.accuracy)}m • Updated: {location.timestamp.toLocaleTimeString()}
            </Text>
          </View>
        </View>
      ) : (
        <View style={styles.noLocationContainer}>
          <Navigation size={48} color={colorScheme === 'dark' ? '#6B7280' : '#9CA3AF'} />
          <Text style={styles.noLocationText}>Tap refresh to get current location</Text>
        </View>
      )}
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
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: isDark ? '#FFFFFF' : '#111827',
  },
  refreshButton: {
    backgroundColor: '#2563EB',
    padding: 8,
    borderRadius: 8,
  },
  refreshButtonDisabled: {
    opacity: 0.6,
  },
  spinning: {
    opacity: 0.7,
  },
  permissionContainer: {
    alignItems: 'center',
    paddingVertical: 20,
  },
  permissionText: {
    fontSize: 16,
    color: isDark ? '#9CA3AF' : '#6B7280',
    marginVertical: 12,
    textAlign: 'center',
  },
  permissionButton: {
    backgroundColor: '#2563EB',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
  },
  permissionButtonText: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
  locationContent: {
    gap: 16,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  locationIcon: {
    padding: 8,
    backgroundColor: isDark ? '#374151' : '#F3F4F6',
    borderRadius: 8,
    marginRight: 12,
  },
  locationDetails: {
    flex: 1,
  },
  locationLabel: {
    fontSize: 12,
    color: isDark ? '#9CA3AF' : '#6B7280',
    marginBottom: 2,
  },
  locationValue: {
    fontSize: 14,
    color: isDark ? '#FFFFFF' : '#111827',
    fontWeight: '500',
  },
  coordinatesRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingTop: 12,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: isDark ? '#374151' : '#E5E7EB',
  },
  coordinate: {
    flex: 1,
    alignItems: 'center',
  },
  coordinateLabel: {
    fontSize: 12,
    color: isDark ? '#9CA3AF' : '#6B7280',
    marginBottom: 4,
  },
  coordinateValue: {
    fontSize: 16,
    color: isDark ? '#FFFFFF' : '#111827',
    fontWeight: '600',
  },
  metaInfo: {
    paddingTop: 12,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: isDark ? '#374151' : '#E5E7EB',
  },
  metaText: {
    fontSize: 12,
    color: isDark ? '#9CA3AF' : '#6B7280',
    textAlign: 'center',
  },
  noLocationContainer: {
    alignItems: 'center',
    paddingVertical: 20,
  },
  noLocationText: {
    fontSize: 14,
    color: isDark ? '#9CA3AF' : '#6B7280',
    marginTop: 12,
    textAlign: 'center',
  },
});
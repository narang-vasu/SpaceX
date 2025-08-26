import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { useEffect, useState } from 'react';
import { View, Text, Button, Platform, Alert, Linking } from 'react-native';
import MapView, { Marker } from 'react-native-maps';

export default function LaunchMap({ pad }: any) {
  const [latitude, setLatitude] = useState()
  const [longitude, setLongitude] = useState()
  
  useEffect(() => {
    getLocationItem();
  }, []);

  const getLocationItem = async () => {
    const value = await AsyncStorage.getItem("location");
    if (value) {
      const { lat, lon } = JSON.parse(value);
      setLatitude(lat);
      setLongitude(lon)
      console.log("Stored Location:", lat, lon);
    }
  }

  function openNativeMaps(lat: number, lng: number, label?: string) {
    const latLng = `${lat},${lng}`;
    if (Platform.OS === 'ios') {
      const url = `maps://?q=${encodeURIComponent(label || latLng)}&ll=${latLng}`;
      Linking.openURL(url).catch(() => {
        const web = `https://maps.apple.com/?q=${latLng}`;
        Linking.openURL(web).catch(() => Alert.alert('Error', 'Could not open maps'));
      });
    } else {
      const googleUrl = `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}&travelmode=driving`;
      Linking.openURL(googleUrl).catch(() => {
        const geo = `geo:${lat},${lng}?q=${lat},${lng}(${encodeURIComponent(label || '')})`;
        Linking.openURL(geo).catch(() => Alert.alert('Error', 'Could not open maps'));
      });
    }
  }

  const padCoord = { latitude: pad.latitude, longitude: pad.longitude };
  const userCoord = latitude && longitude ? { latitude: latitude, longitude: longitude } : null;

  return (
    <View style={{ flex: 1 }}>
      <MapView
        style={{ flex: 1 }}
        initialRegion={{
          latitude: pad.latitude,
          longitude: pad.longitude,
          latitudeDelta: 1,
          longitudeDelta: 1
        }}
        showsUserLocation={true}
      >
        <Marker coordinate={padCoord} title={pad.name} description={pad.full_name} />
        {userCoord && <Marker coordinate={userCoord} title="You" />}
      </MapView>

      <View style={{ padding: 12 }}>
        <Button title="Open in Maps for directions" onPress={() => openNativeMaps(pad.latitude, pad.longitude, pad.full_name)} />
      </View>
    </View>
  );
}

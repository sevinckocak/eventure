import React, { useState, useEffect } from "react";
import { View, StyleSheet } from "react-native";
import MapView, { Marker } from "react-native-maps";
import * as Location from "expo-location";
import { useLocation } from "../context/LocationContext";
import { MapStyle } from "./MapStyle";

const LocationPicker = () => {
  const [initialRegion, setInitialRegion] = useState(null);
  const { location, setLocation } = useLocation();

  useEffect(() => {
    (async () => {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== "granted") return;

      if (location) {
        setInitialRegion({
          latitude: location.latitude,
          longitude: location.longitude,
          latitudeDelta: 0.01,
          longitudeDelta: 0.01,
        });
      } else {
        const loc = await Location.getCurrentPositionAsync({});
        setInitialRegion({
          latitude: loc.coords.latitude,
          longitude: loc.coords.longitude,
          latitudeDelta: 0.01,
          longitudeDelta: 0.01,
        });
      }
    })();
  }, []);

  const handlePress = async (e) => {
    const coords = e.nativeEvent.coordinate;
    const addressInfo = await Location.reverseGeocodeAsync(coords);
    const address = addressInfo[0];
    const fullAddress =
      `${address.name || ""} ${address.street || ""}, ${address.city || ""}`.trim();

    setLocation({
      latitude: coords.latitude,
      longitude: coords.longitude,
      address: fullAddress,
    });
  };

  return (
    <View style={{ flex: 1 }}>
      {initialRegion && (
        <MapView
          style={StyleSheet.absoluteFill}
          initialRegion={initialRegion}
          onPress={handlePress}
          customMapStyle={MapStyle}
        >
          {location && (
            <Marker
              coordinate={{
                latitude: location.latitude,
                longitude: location.longitude,
              }}
              title="Selected Location"
              description={location.address}
            />
          )}
        </MapView>
      )}
    </View>
  );
};

export default LocationPicker;

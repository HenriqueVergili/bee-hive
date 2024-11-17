import React, { useEffect, useRef, useState } from "react";
import {
  View,
  StyleSheet,
  ActivityIndicator,
  ViewStyle,
  Platform,
  Linking,
  Button,
} from "react-native";
import MapView, { Circle, Marker, PROVIDER_GOOGLE } from "react-native-maps";
import { useLocalSearchParams } from "expo-router";
import * as Location from "expo-location";

const MapScreen: React.FC = () => {
  const params = useLocalSearchParams();
  const hiveLatitude = params.latitude
    ? parseFloat(params.latitude as string)
    : 0;
  const hiveLongitude = params.longitude
    ? parseFloat(params.longitude as string)
    : 0;
  const mapRef = useRef<MapView>(null);

  const [userLocation, setUserLocation] =
    useState<Location.LocationObject | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (mapRef.current) {
      mapRef.current.animateToRegion(
        {
          latitude: hiveLatitude,
          longitude: hiveLongitude,
          latitudeDelta: 0.01,
          longitudeDelta: 0.01,
        },
        1000 // Duração em milissegundos
      );
    }
  }, []);

  useEffect(() => {
    (async () => {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== "granted") {
        alert("Permissão de acesso à localização negada");
        setLoading(false);
        return;
      }

      let location = await Location.getCurrentPositionAsync({});
      setUserLocation(location);
      setLoading(false);
    })();
  }, []);

  if (loading) {
    return <ActivityIndicator size="large" color="#0000ff" />;
  }

  const openMaps = () => {
    const lat = hiveLatitude;
    const lon = hiveLongitude;
    const label = "Colmeia";
    const url = Platform.select({
      ios: `maps:0,0?q=${label}@${lat},${lon}`,
      android: `geo:0,0?q=${lat},${lon}(${label})`,
    });

    Linking.openURL(url || "");
  };

  return (
    <View style={styles.container}>
      <MapView
        ref={mapRef}
        provider={PROVIDER_GOOGLE}
        style={styles.map}
        initialRegion={{
          latitude: hiveLatitude,
          longitude: hiveLongitude,
          latitudeDelta: 0.05,
          longitudeDelta: 0.05,
        }}
      >
        <Marker
          coordinate={{ latitude: hiveLatitude, longitude: hiveLongitude }}
          title="Localização da Colmeia"
          description="Colmeia disponível para aluguel"
        />
        <Circle
          center={{ latitude: hiveLatitude, longitude: hiveLongitude }}
          radius={4000}
          strokeColor="rgba(255,150,0,0.5)"
          fillColor="rgba(255,150,0,0.2)"
        />
        {userLocation && (
          <Marker
            coordinate={{
              latitude: userLocation.coords.latitude,
              longitude: userLocation.coords.longitude,
            }}
            title="Sua Localização"
            pinColor="blue"
          />
        )}
      </MapView>
      <Button title="Abrir no Maps" onPress={openMaps} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  } as ViewStyle,
  map: {
    flex: 1,
  } as ViewStyle,
});

export default MapScreen;

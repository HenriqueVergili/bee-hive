import React from "react";
import { View, StyleSheet, ViewStyle } from "react-native";
import MapView, { Circle, PROVIDER_GOOGLE } from "react-native-maps";
import { useLocalSearchParams } from "expo-router";

const MapScreen: React.FC = () => {
  const params = useLocalSearchParams();
  const latitude = params.latitude ? parseFloat(params.latitude as string) : 0;
  const longitude = params.longitude
    ? parseFloat(params.longitude as string)
    : 0;

  return (
    <View style={styles.container}>
      <MapView
        provider={PROVIDER_GOOGLE}
        style={styles.map}
        initialRegion={{
          latitude,
          longitude,
          latitudeDelta: 0.05,
          longitudeDelta: 0.05,
        }}
      >
        <Circle
          center={{ latitude, longitude }}
          radius={4000}
          fillColor="rgba(0, 0, 255, 0.1)"
          strokeColor="rgba(0, 0, 255, 0.5)"
          strokeWidth={2}
        />
      </MapView>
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

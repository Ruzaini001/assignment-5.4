import { useState } from "react";
import {
  ActivityIndicator,
  Button,
  StyleSheet,
  Text,
  View,
} from "react-native";
import * as Location from "expo-location"; // Expo Location API
import MapView, { Marker } from "react-native-maps"; // Map component

function LocationScreen() {
  const [location, setLocation] = useState(); // store current location
  const [retrievingLocation, setRetrievingLocation] = useState(false); // loading indicator

  // Function to request permission and get current location
  const getLocation = async () => {
    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== "granted") {
      alert("Permission to access location was denied.");
      return;
    }

    setRetrievingLocation(true); // show loading indicator
    try {
      const retrievedLocation = await Location.getCurrentPositionAsync();
      setLocation(retrievedLocation); // save location to state
    } catch (error) {
      alert("Error retrieving location: " + error.message);
    } finally {
      setRetrievingLocation(false); // hide loading indicator
    }
  };

  return (
    <View style={styles.container}>
      {/* Top section for buttons and location info */}
      <View style={styles.content}>
        <Button title="Get Location" onPress={getLocation} />
        {/* Display coordinates if location is available */}
        {location && (
          <Text style={styles.coords}>
            Your coordinates: {location.coords.latitude},{" "}
            {location.coords.longitude}
          </Text>
        )}
        {/* Show loading indicator while fetching location */}
        {retrievingLocation && <ActivityIndicator size="large" color="#1971c2" />}
      </View>

      {/* Map to show user location */}
      {location?.coords && (
        <MapView
          style={styles.map}
          initialRegion={{
            latitude: location.coords.latitude,
            longitude: location.coords.longitude,
            latitudeDelta: 0.01, // zoom level
            longitudeDelta: 0.01,
          }}
        >
          {/* Marker at user location */}
          <Marker
            coordinate={{
              latitude: location.coords.latitude,
              longitude: location.coords.longitude,
            }}
            title="You are here"
          />
        </MapView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    justifyContent: "center", // center vertically
    alignItems: "center", // center horizontally
  },
  coords: {
    marginTop: 16,
    fontSize: 16,
  },
  map: {
    flex: 1,
    width: "100%",
    marginTop: 16,
    borderRadius: 8,
  },
});

export default LocationScreen;

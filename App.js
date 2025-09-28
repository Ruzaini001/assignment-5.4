import { Text, View, StyleSheet } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";

import CameraScreen from "./screens/CameraScreen";
import LocationScreen from "./screens/LocationScreen";

// Screen to display scanned barcode data
function BarcodeResult({ route }) {
  const { barcodeData } = route.params; // retrieve scanned barcode data

  return (
    <View style={styles.container}>
      <Text style={styles.text}>Scanned Barcode:</Text>
      <Text style={styles.barcode}>{barcodeData}</Text>
    </View>
  );
}

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// Bottom tabs for Camera and Location
function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        // Set the tab icons based on the route name
        tabBarIcon: ({ color, size }) => {
          let iconName;
          if (route.name === "Camera") iconName = "camera";
          else if (route.name === "Location") iconName = "location";
          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: "#1971c2",
        tabBarInactiveTintColor: "gray",
        headerShown: false, // hide header for bottom tabs
      })}
    >
      <Tab.Screen name="Camera" component={CameraScreen} />
      <Tab.Screen name="Location" component={LocationScreen} />
    </Tab.Navigator>
  );
}

// Root component with stack navigation
export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        {/* Main tabs */}
        <Stack.Screen
          name="Home"
          component={MainTabs}
          options={{ headerShown: false }}
        />
        {/* Screen to display barcode scanning result */}
        <Stack.Screen
          name="BarcodeResult"
          component={BarcodeResult}
          options={{ title: "Barcode Result" }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center", // center vertically
    alignItems: "center", // center horizontally
    padding: 16,
  },
  text: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 8,
  },
  barcode: {
    fontSize: 16,
    color: "blue",
  },
});

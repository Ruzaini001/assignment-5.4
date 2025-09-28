import { useState, useRef } from "react";
import {
  Alert,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { commonStyles } from "../styles/common";
import { CameraView, useCameraPermissions } from "expo-camera";
import { Ionicons } from "@expo/vector-icons";

function CameraScreen({ navigation }) {
  const [facing, setFacing] = useState("back"); // Track which camera (front/back) is active
  const [permission, requestPermission] = useCameraPermissions(); // Hook to manage camera permissions
  const cameraRef = useRef(null); // Reference to camera instance for capturing photos

  // Wait until permission info is loaded before rendering
  if (!permission) return <View />;

  // If permission is not granted, show a message with a button to request permission
  if (!permission.granted) {
    return (
      <View style={styles.permissionContainer}>
        <Text style={styles.permissionMessage}>
          We need your permission to show the camera.
        </Text>
        <TouchableOpacity onPress={requestPermission} style={styles.grantButton}>
          <Text style={styles.grantButtonText}>Grant Permission</Text>
        </TouchableOpacity>
      </View>
    );
  }

  // Function to capture a photo using the camera reference
  const takePhoto = async () => {
    if (!cameraRef.current) return;

    try {
      const photo = await cameraRef.current.takePictureAsync(); // capture photo
      console.log("Photo taken:", photo.uri);
      Alert.alert("Photo Taken", "You captured a photo!"); // notify user
    } catch (error) {
      console.log("Error taking photo:", error);
    }
  };

  // Function to switch between front and back cameras
  const toggleCameraFacing = () => {
    setFacing((current) => (current === "back" ? "front" : "back"));
  };

  // Handle barcode scanning event
  const handleBarcodeScanned = ({ type, data }) => {
    // Navigate to BarcodeResult screen and pass scanned data
    navigation.navigate("BarcodeResult", { barcodeData: data });
  };

  return (
    <View style={commonStyles.container}>
      {/* Camera preview */}
      <CameraView
        facing={facing} // front or back camera
        style={styles.camera}
        ref={cameraRef} // reference to camera for taking photo
        onBarcodeScanned={handleBarcodeScanned} // trigger when barcode is scanned
      />
      {/* Buttons to flip camera and take photo */}
      <View style={styles.buttonsContainer}>
        <TouchableOpacity onPress={toggleCameraFacing} style={styles.button}>
          <Text style={styles.buttonText}>Flip Camera</Text>
          <Ionicons name="camera-reverse" size={36} color="white" />
        </TouchableOpacity>
        <TouchableOpacity onPress={takePhoto} style={styles.button}>
          <Text style={styles.buttonText}>Take Photo</Text>
          <Ionicons name="camera" size={36} color="white" />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  permissionContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  permissionMessage: {
    textAlign: "center",
    marginBottom: 8,
  },
  grantButton: {
    backgroundColor: "#1971c280",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
  },
  grantButtonText: {
    color: "#fff",
    fontWeight: "bold",
    textTransform: "uppercase",
  },
  camera: {
    flex: 1,
    borderRadius: 8,
    overflow: "hidden",
  },
  buttonsContainer: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 20,
    position: "absolute",
    bottom: 64,
    left: 0,
    right: 0,
  },
  button: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
    backgroundColor: "#1971c280",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
  },
  buttonText: {
    color: "#fff",
    fontSize: 12,
    textTransform: "uppercase",
    fontWeight: "bold",
  },
});

export default CameraScreen;

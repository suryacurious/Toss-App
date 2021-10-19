import React from "react";
import { StyleSheet, Text, TouchableOpacity } from "react-native";
import LottieView from "lottie-react-native";

function ActivityIndicator({ visible = false }) {
  if (!visible) return null;

  return (
    <LottieView
      autoPlay
      loop
      style={styles.ActivityIndicator}
      source={require("../assets/animations/loader.json")}
    />
  );
}

const styles = StyleSheet.create({
  ActivityIndicator: {
    zIndex: 1,
  },
});

export default ActivityIndicator;

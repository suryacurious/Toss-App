import React from "react";
import { MaterialCommunityIcons, EvilIcons } from "@expo/vector-icons";
import { Text, StyleSheet, View } from "react-native";

function ScreenTitle({ icon, title, props }) {
  return (
    <View style={styles.captionItem}>
      <MaterialCommunityIcons name={icon} size={24} color="black" />
      <Text style={styles.captionName}>{title}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  captionItem: {
    flex: 1,
    flexDirection: "row",
  },
  captionName: {
    flex: 1,
    flexDirection: "row",
    paddingLeft: 10,
    fontSize: 18,
  },
});

export default ScreenTitle;

import React from "react";
import { StyleSheet } from "react-native";

import Text from "../Text";

function ErrorMessage({ error, visible, type = "error" }) {
  if (!visible || !error) return null;

  return (
    <Text
      style={[
        styles.error,
        type !== "error" ? { color: "green" } : { color: "red" },
      ]}
    >
      {error}
    </Text>
  );
}

const styles = StyleSheet.create({
  error: {
    marginLeft: 15,
    paddingTop : 10
  },
});

export default ErrorMessage;

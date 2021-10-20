import React, { Component, useState } from "react";
import { View, StyleSheet, Text } from "react-native";
import { Button, Snackbar, Banner } from "react-native-paper";
import { Image } from "react-native-expo-image-cache";

function Popupbar({ message, nextActions, visible = false, props }) {
  console.log("In Bar", message, nextActions, visible);
  const [show, setShow] = useState(visible);
  const [text, setText] = useState("");
  const close = () => setShow(false);
  const fixit = (newMsg) => setText(newMsg);

  return (
    <Banner
      visible={show}
      actions={[
        {
          label: "What to do ?",
          onPress: () => {
            fixit(nextActions);
          },
        },
        {
          label: "close",
          onPress: () => {
            close();
          },
        },
      ]}
      icon={
        <Image
          source={{
            uri: "https://avatars3.githubusercontent.com/u/17571969?s=400&v=4",
          }}
          style={styles.icon}
        />
      }
    >
      {text || message}
    </Banner>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "red",
    flex: 1,
    justifyContent: "space-between",
  },
});

export default Popupbar;

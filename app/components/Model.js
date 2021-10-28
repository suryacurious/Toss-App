import React, { useState } from "react";
import { Alert, Modal, StyleSheet, Text, Pressable, View } from "react-native";
import { Entypo } from "@expo/vector-icons";

const AppModel = ({
  children,
  onclose,
}) => {
  const [modalVisible, setModalVisible] = useState(true);
  console.log("Model reached");
  return (
    <View style={styles.centeredView}>
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onDismiss={onclose}
        onRequestClose={onclose}
      >
        <View style={styles.centeredView2}>
          <View style={styles.modalView}>
            <Pressable style={[styles.projectPer]} onPress={onclose}>
              <Entypo
                name="cross"
                size={24}
                color="black"
                style={[styles.projectPer]}
              />
            </Pressable>

            <View>{children}</View>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  centeredView: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 22,
    minHeight: 30,
    minWidth: 100,
  },
  modalView: {
    marginTop: 240,
    marginHorizontal: 20,
    minHeight: 500,
    minWidth: 300,
    backgroundColor: "white",
    borderRadius: 20,
    padding: 35,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  projectContainer: {
    margin: 8,
    borderRadius: 15,
    overflow: "hidden",
    padding: 8,
    paddingBottom: 10,
  },
  projectItem: {
    flexDirection: "row",
  },
  projectName: {
    flex: 1,
    flexDirection: "row",
    paddingLeft: 10,
  },
  projectPer: {
    flex: 1,
    flexDirection: "row",
    alignItems: "flex-end",
    alignContent: "flex-end",
    alignSelf: "flex-end",
    marginRight: 0,
    padding: 5,
    textAlign: "right",
  },
});

export default AppModel;

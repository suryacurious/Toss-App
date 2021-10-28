import React, { useContext, useEffect } from "react";
import useState from "react-usestateref";
import * as ImagePicker from "expo-image-picker";

import {
  StyleSheet,
  ScrollView,
  ToastAndroid,
  Text,
  View,
  RefreshControl,
  TouchableOpacity,
  TextInput,
  Platform,
} from "react-native";
import * as Yup from "yup";
import {
  MaterialCommunityIcons,
  MaterialIcons,
  EvilIcons,
  AntDesign,
  Ionicons,
} from "@expo/vector-icons";
import authApi from "../api/auth";
import useApi from "../hooks/useApi";
import Screen from "../components/Screen";
import {
  Form,
  FormField,
  SubmitButton,
  ErrorMessage,
} from "../components/forms";
import AuthContext from "../auth/context";
import { Avatar, Card, IconButton } from "react-native-paper";
import useAuth from "../auth/useAuth";
import colors from "../config/colors";
import usersApi from "../api/users";
import client from "../api/client";
import ActivityIndicator from "../components/ActivityIndicator";
import users from "../api/users";

const validationSchema = Yup.object().shape({
  purchaseName: Yup.string().required().label("Purchase name"),
  itemName: Yup.string().required().label("Item name"),
  quantity: Yup.number().required().min(1).label("Quantity"),
  price: Yup.number().required().min(1).label("Price"),
});

function AddPurchaseScreen(props) {
  const [loginfailedMsg, setLoginFailedMsg, loginfailedMsgRef] = useState("");
  const [progress, setProgress, progressRef] = useState(100);
  const [refreshing, setRefreshing, refreshingRef] = useState(false);
  const [reload, setreload, reloadRef] = useState([]);
  const [billImage, setbillImage, billImageRef] = useState({
    name: "",
    value: "",
  });
  const [itemImage, setitemImage, itemImageRef] = useState({
    name: "",
    value: "",
  });

  const loadOnInit = async () => {
    try {
    } catch (e) {
      console.log(e);
    }
  };

  const handleSubmit = async ({ purchaseName, itemName, quantity, price }) => {
    setLoginFailedMsg("");
    // console.log(
    //   purchaseName,
    //   itemName,
    //   billImageRef.current.value,
    //   itemImageRef.current.value,
    //   quantity,
    //   price
    // );
    setProgress(0);
    const result = await users.addPurchase(
      purchaseName,
      itemName,
      billImageRef.current.value,
      itemImageRef.current.value,
      quantity,
      price
    );
    setLoginFailedMsg(result.data?.message || result.data?.nextActions);
    setreload(!reloadRef.current);
    setProgress(100);
    loadOnInit();
  };

  const uploadBillGallery = async () => {
    if (Platform.OS !== "web") {
      const x = await ImagePicker.requestMediaLibraryPermissionsAsync();
      console.log(x);
      if (!x.granted) {
        alert("Sorry, we need camera roll permissions to make this work!");
      }
    }

    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      base64: true,
      exif: true,
      aspect: [3, 4],
      quality: 0.01,
    });

    console.log(result.uri.toString().split("ImagePicker/")[1]);

    if (!result.cancelled) {
      setbillImage({
        name:
          result.uri.toString().split("ImagePicker/")[1] || "Bill Image Added",
        value: "data:image/jpeg;base64," + result.base64,
      });
      setreload(!reloadRef.current);
    }
  };

  const uploadItemGallery = async () => {
    if (Platform.OS !== "web") {
      const x = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (!x.granted) {
        alert("Sorry, we need camera roll permissions to make this work!");
      }
    }
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      base64: true,
      aspect: [4, 3],
      quality: 0.01,
    });

    console.log(result.uri.toString().split("ImagePicker/")[1]);

    if (!result.cancelled) {
      setitemImage({
        name:
          result.uri.toString().split("ImagePicker/")[1] || "Item Image Added",
        value: "data:image/jpeg;base64," + result.base64,
      });
      setreload(!reloadRef.current);
    }
  };

  useEffect(() => {}, [reload]);

  return (
    <ScrollView>
      <Screen style={styles.container}>
        <ActivityIndicator visible={refreshing || progress === 0} />

        <Form
          initialValues={{
            purchaseName: "",
            itemName: "",
          }}
          onSubmit={handleSubmit}
          validationSchema={validationSchema}
        >
          <ErrorMessage
            error={loginfailedMsgRef.current?.length}
            visible={loginfailedMsgRef.current}
          />
          <FormField
            autoCapitalize="none"
            autoCorrect={false}
            icon="rename-box"
            name="purchaseName"
            placeholder="Name of purchase"
          />

          <FormField
            autoCapitalize="none"
            autoCorrect={false}
            icon="rename-box"
            name="itemName"
            placeholder="Item name"
          />

          <FormField
            autoCapitalize="none"
            autoCorrect={false}
            icon="rename-box"
            keyboardType="numeric"
            name="quantity"
            placeholder="Quantity"
          />

          <FormField
            autoCapitalize="none"
            autoCorrect={false}
            icon="rename-box"
            keyboardType="numeric"
            name="price"
            placeholder="Price of single item"
          />

          <View style={styles.projectItem} key={`uploadBill`}>
            <Text style={styles.puser}>
              {billImageRef.current?.name?.length > 0
                ? billImageRef.current?.name
                : "Upload Bill"}
            </Text>
            <TouchableOpacity
              onPress={() => uploadBillGallery()}
              style={styles.icon}
            >
              <MaterialIcons
                name="add-photo-alternate"
                size={28}
                color="black"
              />
            </TouchableOpacity>
          </View>

          <View style={styles.projectItem} key={`uploadItem`}>
            <Text style={styles.puser}>
              {itemImageRef.current?.name?.length > 0
                ? itemImageRef.current?.name
                : "Upload Item image"}
            </Text>
            <TouchableOpacity
              onPress={() => uploadItemGallery()}
              style={styles.icon}
            >
              <MaterialIcons
                name="add-photo-alternate"
                size={28}
                color="black"
              />
            </TouchableOpacity>
          </View>

          <SubmitButton
            title="Add purchase"
            disabled={progress === 0 ? true : false}
          />
        </Form>
      </Screen>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 10,
  },
  npu: {
    marginLeft: 20,
    color: colors.grey,
  },
  projectContainer: {
    margin: 8,
    borderRadius: 15,
    overflow: "hidden",
    padding: 8,
    paddingBottom: 10,
  },
  traitDesc: {
    color: colors.grey,
    marginLeft: 45,
    marginRight: 10,
    paddingBottom: 10,
  },
  projectItem: {
    flexDirection: "row",
    marginLeft: 10,
    padding: 5,
  },
  icon: {
    padding: 10,
  },
  puser: {
    flex: 1,
    flexDirection: "row",
    padding: 10,
  },
  projectPer: {
    flex: 1,
    flexDirection: "row",
    alignItems: "flex-end",
    alignContent: "flex-end",
    alignSelf: "flex-end",
    marginRight: 10,
    textAlign: "right",
  },
  logo: {
    alignSelf: "center",
    marginTop: 100,
    marginBottom: 20,
  },
  tradeMark: {
    color: colors.black,
    fontWeight: "bold",
    flex: 1,
    flexDirection: "row",
  },
  notice: {
    flexDirection: "row",
    paddingHorizontal: 10,
    color: colors.black,
    textAlign: "justify",
  },
  captionItem: {
    paddingHorizontal: 10,
    flexDirection: "row",
  },
});

export default AddPurchaseScreen;

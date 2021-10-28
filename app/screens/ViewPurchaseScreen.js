import React, { useContext, useEffect } from "react";
import useState from "react-usestateref";
import {
  StyleSheet,
  ScrollView,
  ToastAndroid,
  Text,
  View,
  RefreshControl,
  TouchableOpacity,
} from "react-native";
import * as Yup from "yup";
import {
  MaterialCommunityIcons,
  EvilIcons,
  AntDesign,
  FontAwesome,
} from "@expo/vector-icons";
import dayjs from "dayjs";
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
import {
  Avatar,
  Button,
  Card,
  IconButton,
  TextInput,
} from "react-native-paper";
import { Image } from "react-native";
import useAuth from "../auth/useAuth";
import colors from "../config/colors";
import usersApi from "../api/users";
import client from "../api/client";
import ActivityIndicator from "../components/ActivityIndicator";
import users from "../api/users";
import AppModel from "../components/Model";

function ViewPurchaseScreen(props) {
  const [progress, setProgress, progressRef] = useState(100);
  const [refreshing, setRefreshing, refreshingRef] = useState(false);
  const [purchases, setpurchases, purchasesRef] = useState({});
  const [reload, setreload, reloadRef] = useState(false);
  const [showModel, setshowModel, showModelRef] = useState(false);
  const [imageUrl, setimageUrl, imageUrlRef] = useState("");

  const loadOnInit = async () => {
    try {
      setRefreshing(true);
      const res = await usersApi.getPurchases();
      setpurchases(res?.data);
      setRefreshing(false);
    } catch (e) {
      console.log(e);
    }
  };

  const delTestimonial = async (delid) => {
    setProgress(0);
    console.log("delid", delid);
    await users.deletePurchase(delid);
    setProgress(100);
    loadOnInit();
  };

  useEffect(() => {
    loadOnInit();
  }, [reload]);

  return (
    <ScrollView>
      {showModelRef.current ? (
        <AppModel onclose={() => setshowModel(false)}>
          <Image
            style={styles.bill_image}
            source={{
              uri: imageUrlRef.current,
            }}
          />
        </AppModel>
      ) : null}

      <Screen style={styles.container}>
        <ActivityIndicator visible={refreshingRef.current || progress === 0} />

        <React.Fragment key="Testimonials">
          {refreshingRef.current === false ? (
            purchasesRef.current?.length ? (
              purchasesRef.current.map((project, idx) => {
                return (
                  <Card style={styles.projectContainer} key={`root_r_${idx}`}>
                    <View style={styles.projectItem} key={`root_1_${idx}`}>
                      <Text
                        style={styles.puser}
                      >{`${project?.purchase_name}`}</Text>
                      <TouchableOpacity
                        onPress={() => delTestimonial(project?.id)}
                      >
                        <MaterialCommunityIcons
                          name={"delete"}
                          size={24}
                          color="black"
                        />
                      </TouchableOpacity>
                    </View>
                    <Text
                      style={styles.traitDesc}
                    >{`Recorded by ${project?.recorder}`}</Text>

                    <Text style={styles.traitDesc}>{`On ${dayjs(
                      project?.date
                    ).format("MMM D, YYYY")} bought ${project?.quantity} ${
                      project?.item_name
                    } each of Rs ${project?.item_price}/-`}</Text>

                    <View style={styles.projectItem} key={`root_3_${idx}`}>
                      <TouchableOpacity
                        onPress={() => {
                          setimageUrl(project?.item_image);
                          setshowModel(true);
                        }}
                      >
                        <Text style={styles.traitDesc}>{`View Item`}</Text>
                      </TouchableOpacity>
                      <TouchableOpacity
                        style={[styles.traitDesc, styles.projectPer]}
                        onPress={() => {
                          setimageUrl(project?.bill_image);
                          setshowModel(true);
                        }}
                      >
                        <Text
                          style={[styles.traitDesc, styles.projectPer]}
                        >{`View Bill`}</Text>
                      </TouchableOpacity>
                    </View>
                  </Card>
                );
              })
            ) : (
              <Text style={styles.npu}>No purchases made ! </Text>
            )
          ) : (
            <Text style={styles.npu}>Loading... </Text>
          )}
        </React.Fragment>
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
  bill_image: {
    height: 400,
    width: 250,
    resizeMode: "contain",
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
    marginLeft: 8,
    marginRight: 10,
    paddingBottom: 3,
  },
  projectItem: {
    flexDirection: "row",
    marginLeft: 1,
    padding: 5,
  },
  puser: {
    flex: 1,
    flexDirection: "row",
    paddingLeft: 8,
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

export default ViewPurchaseScreen;

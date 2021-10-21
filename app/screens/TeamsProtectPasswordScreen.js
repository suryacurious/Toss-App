import React, { useContext, useState, useEffect } from "react";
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
import { MaterialCommunityIcons, EvilIcons } from "@expo/vector-icons";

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

const validationSchema = Yup.object().shape({
  subjectEmail: Yup.string().required().email().label("Email"),
  subjectName: Yup.string().required().label("Name"),
});

function TeamsProtectPasswordScreen(props) {
  const [loginfailedMsg, setLoginFailedMsg] = useState("");
  const [progress, setProgress] = useState(100);
  const [refreshing, setRefreshing] = React.useState(false);

  const myDataAPI = useApi(usersApi.myData);
  const protectedUsers = useApi(usersApi.getProtectedPasswords);

  const loadOnInit = async () => {
    try {
      setRefreshing(true);
      protectedUsers.request();
      myDataAPI.request();
    } catch (e) {
      console.log(e);
    }
  };

  const email2name = async (email) => {
    try {
      const res = await client.get("/auth/email2name", { email });
      console.log("email2Name", res, res.data?.type, typeof res.data?.type);
      return res.data?.type.toString();
    } catch (e) {
      console.log(e);
    }
  };

  const delProtection = async (subjectid) => {
    setLoginFailedMsg("");
    console.log("subjectid", subjectid);

    const result = await client.delete(
      "/support/delProtectPassword",
      {},
      {
        headers: {
          subjectid,
        },
      }
    );
    console.log("repc", result);
    if ([401, 403].includes(result.status)) {
      ToastAndroid.show(result.data?.nextActions, ToastAndroid.LONG);
    } else {
      ToastAndroid.show(result.data?.message, ToastAndroid.LONG);
    }
    protectedUsers.request();
    loadOnInit();
  };

  const handleSubmit = async ({ subjectEmail, subjectName }) => {
    setLoginFailedMsg("");
    console.log(subjectEmail, subjectName);
    setProgress(0);

    const result = await client.post(
      "/support/protectPassword",
      {},
      {
        headers: {
          subjectEmail,
          subjectName,
        },
      }
    );
    console.log("repc", result);
    if ([401, 403].includes(result.status)) {
      setLoginFailedMsg(result.data?.nextActions);
    } else {
      setLoginFailedMsg(result.data?.message);
    }
    setProgress(100);
    loadOnInit();
  };

  useEffect(() => {
    loadOnInit();
  }, []);

  return (
    <ScrollView>
      <Screen style={styles.container}>
        <ActivityIndicator visible={myDataAPI.loading} />

        <Form
          initialValues={{ subjectEmail: "", subjectName: "" }}
          onSubmit={handleSubmit}
          validationSchema={validationSchema}
        >
          <Text style={styles.notice}>
            This protection area is only for protecting the Microsoft accounts
            provided by
          </Text>
          <View style={styles.captionItem}>
            <Text style={styles.tradeMark}>
              UshaRama College of Engineering & Technology{" "}
              <MaterialCommunityIcons
                name={"trademark"}
                size={20}
                color="black"
              />
            </Text>
          </View>
          <ErrorMessage error={loginfailedMsg} visible={loginfailedMsg} />
          <FormField
            autoCapitalize="none"
            autoCorrect={false}
            icon="rename-box"
            label="Name"
            name="subjectName"
            placeholder="Name of User"
            textContentType="name"
          />
          <FormField
            autoCapitalize="none"
            autoCorrect={false}
            label="Email"
            icon="email"
            keyboardType="email-address"
            name="subjectEmail"
            placeholder="Microsoft Email"
            textContentType="emailAddress"
          />

          <SubmitButton
            title="Protect Password"
            disabled={progress === 0 ? true : false}
          />
        </Form>

        <React.Fragment key="Protected Users">
          <Card style={styles.projectContainer}>
            <Card.Title title="Protected Users" />
            {protectedUsers.loading ? (
              <Text style={styles.projectName}>{"Loading ..."}</Text>
            ) : protectedUsers.data ? (
              protectedUsers.data.length > 0 ? (
                protectedUsers.data.map((project) => (
                  <>
                    <View style={styles.projectItem}>
                      <MaterialCommunityIcons
                        name={"music-note-whole-dotted"}
                        size={24}
                        color="black"
                      />
                      <Text
                        style={styles.puser}
                      >{`${project.name} added by ${project.addedBY}`}</Text>
                      <TouchableOpacity
                        onPress={() => delProtection(project.id)}
                      >
                        <MaterialCommunityIcons
                          name={"delete"}
                          size={24}
                          color="black"
                        />
                      </TouchableOpacity>
                    </View>
                    <Text style={styles.traitDesc}>{project.email}</Text>
                  </>
                ))
              ) : (
                <Text style={styles.npu}>No Protected Users ! </Text>
              )
            ) : (
              <Text style={styles.npu}>No Protected Users ! </Text>
            )}
          </Card>
        </React.Fragment>
      </Screen>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 10,
    backgroundColor: colors.light,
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
  puser: {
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

export default TeamsProtectPasswordScreen;

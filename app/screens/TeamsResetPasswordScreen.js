import React, { useContext, useState, useEffect } from "react";
import { StyleSheet, Image, ToastAndroid, Text, View } from "react-native";
import * as Yup from "yup";
import { MaterialCommunityIcons, EvilIcons } from "@expo/vector-icons";

import authApi from "../api/auth";
import Screen from "../components/Screen";
import {
  Form,
  FormField,
  SubmitButton,
  ErrorMessage,
} from "../components/forms";
import AuthContext from "../auth/context";
import useAuth from "../auth/useAuth";
import colors from "../config/colors";
import usersApi from "../api/users";
import ActivityIndicator from "../components/ActivityIndicator";

const validationSchema = Yup.object().shape({
  subjectEmail: Yup.string().required().email().label("Email"),
});

function TeamsResetPasswordScreen(props) {
  const [loginfailedMsg, setLoginFailedMsg] = useState("");
  const [progress, setProgress] = useState(100);
  const [refreshing, setRefreshing] = React.useState(false);

  const myDataAPI = useApi(usersApi.myData);

  const loadOnInit = async () => {
    try {
      setRefreshing(true);
      myDataAPI.request();
    } catch (e) {
      console.log(e);
    }
  };

  const handleSubmit = async ({ subjectEmail }) => {
    if (!subjectEmail.length > 0) {
      return;
    }

    console.log(subjectEmail);
    setProgress(0);
    const result = useApi(usersApi.resetPassword(subjectEmail));
    result.request(true);

    if (result) {
      setProgress(100);
    }

    if (result.status === 400 || result.status === 403) {
      setLoginFailedMsg(result.data?.message);
    }
    setLoginFailed(true);
    setLoginFailedMsg(result.data?.nextActions);
  };

  useEffect(() => {
    loadOnInit();
  }, []);

  return (
    <Screen style={styles.container}>
      <ActivityIndicator visible={myDataAPI.loading} />
      <MaterialCommunityIcons
        name={"microsoft-teams"}
        size={40}
        style={styles.logo}
        color="black"
      />

      <Form
        initialValues={{ subjectEmail: "" }}
        onSubmit={handleSubmit}
        validationSchema={validationSchema}
      >
        <Text style={styles.notice}>
          This reset area is only for resetting the Microsoft accounts provided
          by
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
          icon="email"
          keyboardType="email-address"
          name="subjectEmail"
          placeholder="Microsoft Email"
          textContentType="emailAddress"
        />

        <SubmitButton
          title="Reset Password"
          disabled={progress === 0 ? true : false}
        />
      </Form>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 10,
    backgroundColor: colors.light,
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

export default TeamsResetPasswordScreen;

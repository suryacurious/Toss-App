import React, { useContext, useState } from "react";
import { StyleSheet, Image, ToastAndroid } from "react-native";
import * as Yup from "yup";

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

const validationSchema = Yup.object().shape({
  email: Yup.string().required().email().label("Email"),
  password: Yup.string().required().label("Password"),
});

function TeamsResetPasswordScreen(props) {
  const { logIn } = useAuth();

  const [loginfailed, setLoginFailed] = useState(false);
  const [loginfailedMsg, setLoginFailedMsg] = useState("");
  const [mfaUser, setMfaUser] = useState(false);

  return (
    <Screen style={styles.container}>
      <Image style={styles.logo} source={require("../assets/logo-red.png")} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 10,
  },
  logo: {
    width: 80,
    height: 80,
    alignSelf: "center",
    marginTop: 50,
    marginBottom: 20,
  },
});

export default TeamsResetPasswordScreen;

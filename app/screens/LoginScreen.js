import React, { useState } from "react";
import { Image, StyleSheet, ToastAndroid } from "react-native";
import * as Yup from "yup";
import authApi from "../api/auth";
import useAuth from "../auth/useAuth";
import {
  ErrorMessage,
  Form,
  FormField,
  SubmitButton,
} from "../components/forms";
import Screen from "../components/Screen";
import colors from "../config/colors";

const validationSchema = Yup.object().shape({
  email: Yup.string().required().email().label("Email"),
  password: Yup.string().required().label("Password"),
});

function LoginScreen(props) {
  const { logIn } = useAuth();

  const [loginfailed, setLoginFailed] = useState(false);
  const [loginfailedMsg, setLoginFailedMsg] = useState("");
  const [mfaUser, setMfaUser] = useState(false);
  const [pressed, setPressed] = useState(false);

  // Authstorage.removeToken();

  const handleSubmit = async ({ email, password, code }) => {
    console.log(email, password, code);
    setPressed(true);
    const result = await authApi.login(email, password, Number(code));
    console.log(result);
    if (result.status === 200) {
      setLoginFailed(false);
      const userId = result.data?.message;
      const authCode = result.data?.nextActions;
      console.log(userId, authCode);
      await logIn(userId, authCode);
    } else {
      if (result.status === 400) {
        setMfaUser(true);
      }
      setPressed(false);
      setLoginFailed(true);
      setLoginFailedMsg(result.data?.message);
      if (result.data?.nextActions) {
        ToastAndroid.show(result.data?.nextActions, ToastAndroid.SHORT);
      }
      return;
    }
  };

  return (
    <Screen style={styles.container}>
      <Image style={styles.logo} source={require("../assets/logo-transperant.png")} />
      <Form
        initialValues={{ email: "", password: "", code: "" }}
        onSubmit={handleSubmit}
        validationSchema={validationSchema}
      >
        <ErrorMessage error={loginfailedMsg} visible={loginfailed} />
        <FormField
          autoCapitalize="none"
          autoCorrect={false}
          icon="email"
          keyboardType="email-address"
          name="email"
          placeholder="Email"
          textContentType="emailAddress"
        />
        <FormField
          autoCapitalize="none"
          autoCorrect={false}
          icon="lock"
          name="password"
          placeholder="Password"
          secureTextEntry
          textContentType="password"
        />

        {mfaUser ? (
          <FormField
            autoCapitalize="none"
            autoCorrect={false}
            icon="two-factor-authentication"
            keyboardType="numeric"
            name="code"
            placeholder="2FA Code"
          />
        ) : null}

        <SubmitButton title="Login" disabled={pressed} />
      </Form>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 10,
    backgroundColor: colors.white,
  },
  logo: {
    width: 80,
    height: 80,
    alignSelf: "center",
    marginTop: 50,
    marginBottom: 20,
  },
});

export default LoginScreen;

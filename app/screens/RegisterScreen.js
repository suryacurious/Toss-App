import React, { useContext, useState } from "react";
import { StyleSheet, ToastAndroid } from "react-native";
import * as Yup from "yup";
import useAuth from "../auth/useAuth";
import authApi from "../api/auth";
import Screen from "../components/Screen";
import {
  Form,
  FormField,
  SubmitButton,
  ErrorMessage,
} from "../components/forms";

import routes from "../navigation/routes";

const validationSchema = Yup.object().shape({
  name: Yup.string().required().label("Name"),
  email: Yup.string().required().email().label("Email"),
  password: Yup.string().required().label("Password"),
});

function RegisterScreen({ navigation }) {
  const [registerfailed, setRegisterFailed] = useState(false);
  const [registerfailedMsg, setRegisterFailedMsg] = useState("");
  const [pressed, setPressed] = useState(false);
  setPressed(true);
  const handleSubmit = async ({ name, email, password }) => {
    console.log(email, password);
    const result = await authApi.register(name, email, password);
    console.log(result);
    setRegisterFailed(false);

    if (!result.ok) {
      setRegisterFailed(true);
      setPressed(false);
    } else {
      navigation.navigate(routes.LOGIN);
    }
    setRegisterFailedMsg(result.data?.message);
    ToastAndroid.show(result.data?.nextActions, ToastAndroid.LONG);
    return;
  };

  return (
    <Screen style={styles.container}>
      <Form
        initialValues={{ name: "", email: "", password: "" }}
        onSubmit={handleSubmit}
        validationSchema={validationSchema}
      >
        <ErrorMessage
          error={registerfailedMsg}
          visible={true}
          type={registerfailed ? "error" : "success"}
        />
        <FormField
          autoCorrect={false}
          icon="account"
          name="name"
          placeholder="Name"
        />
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
        <SubmitButton title="Register" disabled={pressed} />
      </Form>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 10,
  },
});

export default RegisterScreen;

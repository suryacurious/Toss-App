import React, { useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import * as Yup from "yup";
import users from "../api/users";
import ActivityIndicator from "../components/ActivityIndicator";
import {
  ErrorMessage, Form,
  FormField,
  SubmitButton
} from "../components/forms";
import Screen from "../components/Screen";
import colors from "../config/colors";


const validationSchema = Yup.object().shape({
  projectName: Yup.string().required().min(5).label("Project Name"),
});

function CreateProjectScreen(props) {
  const [loginfailedMsg, setLoginFailedMsg] = useState("");
  const [progress, setProgress] = useState(100);
  const [refreshing, setRefreshing] = useState(false);

  const handleSubmit = async ({ projectName }) => {
    console.log(projectName);
    setProgress(0);
    const result = await users.createProject(projectName);
    setLoginFailedMsg(result.data?.message || result.data?.nextActions);
    setProgress(100);
    loadOnInit();
  };

  return (
    <Screen style={styles.container}>
      <ActivityIndicator visible={refreshing || progress === 0} />

      <Form
        initialValues={{ projectName: "" }}
        onSubmit={handleSubmit}
        validationSchema={validationSchema}
      >
        <View style={styles.captionItem}>
          <Text style={styles.tradeMark}>
            Remember the user who creates the project becomes the owner/leader
            of the project
          </Text>
        </View>
        <View style={styles.captionItem}>
          <Text style={styles.notice}>
            If you are not the Team leader , ask your team leader to create the
            project for you and add you into the team{" "}
          </Text>
        </View>

        <ErrorMessage error={loginfailedMsg} visible={loginfailedMsg} />
        <FormField
          autoCapitalize="none"
          autoCorrect={false}
          icon="flask"
          keyboardType="email-address"
          name="projectName"
          placeholder="Project Name"
          textContentType="none"
        />

        <SubmitButton
          title="Create Project"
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

export default CreateProjectScreen;

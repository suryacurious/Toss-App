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
import { FontAwesome } from "@expo/vector-icons";
import { Avatar, Card, IconButton } from "react-native-paper";
import useAuth from "../auth/useAuth";
import colors from "../config/colors";
import usersApi from "../api/users";
import client from "../api/client";
import dayjs from "dayjs";
import ActivityIndicator from "../components/ActivityIndicator";
import users from "../api/users";

const validationSchema = Yup.object().shape({
  fundDesc: Yup.string().required().min(5).label("Description"),
  fundSource: Yup.string().required().min(5).label("Source"),
  fundAmount: Yup.number().required().min(1).label("Amount"),
});

function FundsScreen(props) {
  const [loginfailedMsg, setLoginFailedMsg, loginfailedMsgRef] = useState("");
  const [progress, setProgress, progressRef] = useState(100);
  const [refreshing, setRefreshing, refreshingRef] = useState(false);
  const [funds, setfunds, fundsRef] = useState([]);
  const [reload, setreload, reloadRef] = useState([]);

  const loadOnInit = async () => {
    try {
      setRefreshing(true);
      const res = await users.getFunds();
      setfunds(res?.data);
      setRefreshing(false);
    } catch (e) {
      console.log(e);
    }
  };

  const delFund = async (subjectid) => {
    setLoginFailedMsg("");
    console.log("subjectid", subjectid);
    await users.delFunds(subjectid);
    setreload(!reloadRef.current);
    loadOnInit();
  };

  const handleSubmit = async ({ fundSource, fundDesc, fundAmount }) => {
    setLoginFailedMsg("");
    console.log(fundSource, fundDesc, fundAmount);
    setProgress(0);
    const result = await users.setFunds(
      fundSource,
      fundDesc,
      Number(fundAmount)
    );
    setLoginFailedMsg(result.data?.message || result.data?.nextActions);
    setreload(!reloadRef.current);
    setProgress(100);
    loadOnInit();
  };

  useEffect(() => {
    loadOnInit();
  }, [reload]);

  return (
    <ScrollView>
      <Screen style={styles.container}>
        <ActivityIndicator visible={refreshing || progress === 0} />

        <Form
          initialValues={{ fundDesc: "", fundSource: "" }}
          onSubmit={handleSubmit}
          validationSchema={validationSchema}
        >
          <ErrorMessage error={loginfailedMsg} visible={loginfailedMsg} />
          <FormField
            autoCapitalize="none"
            autoCorrect={false}
            icon="rename-box"
            name="fundSource"
            placeholder="Source"
            textContentType="name"
          />
          <FormField
            autoCapitalize="none"
            autoCorrect={false}
            icon="rename-box"
            name="fundDesc"
            placeholder="Description"
            textContentType="name"
          />
          <FormField
            autoCapitalize="none"
            autoCorrect={false}
            icon="rename-box"
            keyboardType="numeric"
            name="fundAmount"
            placeholder="Amount"
            textContentType="name"
          />

          <SubmitButton
            title="Add Fund"
            disabled={progress === 0 ? true : false}
          />
        </Form>

        <React.Fragment key="Funds Records">
          <Card style={styles.projectContainer}>
            <Card.Title title="Funds Records" />
            {refreshingRef.current ? (
              <Text style={styles.projectName}>{"Loading ..."}</Text>
            ) : fundsRef.current ? (
              fundsRef.current.length > 0 ? (
                fundsRef.current.map((project, idx) => (
                  <>
                    <View style={styles.projectItem} key={`${project.id}_idx`}>
                      <FontAwesome name="rupee" size={24} color="black" />
                      <Text style={styles.puser}>{`Received ${
                        project.amount
                      } on ${dayjs(project.date).format("MMM D, YYYY")} from ${
                        project.source
                      } as part of ${project.description}`}</Text>
                      <TouchableOpacity onPress={() => delFund(project.id)}>
                        <MaterialCommunityIcons
                          name={"delete"}
                          size={24}
                          color="black"
                        />
                      </TouchableOpacity>
                    </View>
                    <Text style={styles.traitDesc}>{project.entry}</Text>
                  </>
                ))
              ) : (
                <Text style={styles.npu}>No Funds records ! </Text>
              )
            ) : (
              <Text style={styles.npu}>No Funds records ! </Text>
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

export default FundsScreen;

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
import {
  Avatar,
  Button,
  Card,
  IconButton,
  TextInput,
} from "react-native-paper";
import useAuth from "../auth/useAuth";
import colors from "../config/colors";
import usersApi from "../api/users";
import client from "../api/client";
import ActivityIndicator from "../components/ActivityIndicator";
import users from "../api/users";

function TestimonialsScreen(props) {
  const [progress, setProgress, progressRef] = useState(100);
  const [refreshing, setRefreshing, refreshingRef] = useState(false);
  const [testimonials, settestimonials, testimonialsRef] = useState({});
  const [newTestimonial, setnewTestimonial, newTestimonialRef] = useState("");
  const [reload, setreload, reloadRef] = useState(false);
  const [showForm, setshowForm, showFormRef] = useState(false);
  const [userDetails, setUserDetails, userDetailsRef] = useState({});

  const loadOnInit = async () => {
    try {
      setRefreshing(true);
      const res = await usersApi.getTestimonials();
      settestimonials(res?.data);
      const result = await usersApi.myData();
      setUserDetails(result.data);
      setRefreshing(false);
    } catch (e) {
      console.log(e);
    }
  };

  const delTestimonial = async (delid) => {
    setProgress(0);
    console.log("delid", delid);
    await users.deleteTestimonial(delid);
    setProgress(100);
    loadOnInit();
  };

  const handleAddNewTestimonial = async () => {
    setProgress(0);
    await users.addTestimonial(
      newTestimonialRef.current,
      userDetailsRef.current?.email
    );
    setProgress(100);
    setshowForm(!showFormRef.current);
    loadOnInit();
  };

  useEffect(() => {
    loadOnInit();
  }, [reload]);

  return (
    <ScrollView>
      <Screen style={styles.container}>
        <ActivityIndicator visible={refreshingRef.current || progress === 0} />

        <View style={styles.projectItem} key={`root`}>
          <Text style={styles.puser}>Add a testimonial</Text>
          <TouchableOpacity onPress={() => setshowForm(!showFormRef.current)}>
            <AntDesign name="pluscircle" size={24} color="black" />
          </TouchableOpacity>
        </View>

        {showFormRef.current && (
          <View>
            <TextInput
              key={"testimonial"}
              multiline={true}
              placeholder="Your testimonial here"
              style={styles.projectName}
              keyboardType={"default"}
              autoFocus={true}
              onChangeText={(text) => setnewTestimonial(text)}
            />
            <Button
              style={styles.projectPer}
              disabled={progress === 0 ? true : false}
              onPress={() => handleAddNewTestimonial()}
            >
              Add Testimonial
            </Button>
          </View>
        )}

        <React.Fragment key="Testimonials">
          {refreshingRef.current === false ? (
            testimonialsRef.current?.length ? (
              testimonialsRef.current.map((project, idx) => {
                return (
                  <Card style={styles.projectContainer} key={`root_1_${idx}`}>
                    <View style={styles.projectItem} key={`root_2_${idx}`}>
                      <AntDesign name="star" size={20} color="black" />
                      <Text style={styles.puser}>{`${project?.rater}`}</Text>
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
                    <Text style={styles.traitDesc}>{`${project?.desc}`}</Text>
                  </Card>
                );
              })
            ) : (
              <Text style={styles.npu}>No Testimonials ! </Text>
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

export default TestimonialsScreen;

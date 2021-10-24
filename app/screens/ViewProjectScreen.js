import React, { useContext, useState, useEffect } from "react";
import { List } from "react-native-paper";
import {
  StyleSheet,
  Image,
  ToastAndroid,
  Text,
  View,
  FlatList,
  Picker,
} from "react-native";
import * as Yup from "yup";
import { ListItem, ListItemSeparator } from "../components/lists";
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
import useApi from "../hooks/useApi";
import client from "../api/client";

const validationSchema = Yup.object().shape({
  projectName: Yup.string().required().min(5).label("Project Name"),
});

function ViewProjectScreen(props) {
  const [loginfailedMsg, setLoginFailedMsg] = useState("");
  const [projProgress, setProjProgress] = useState(0);
  const [refreshing, setRefreshing] = React.useState(false);
  const [selectProject, setSelectedProject] = useState({});
  const [allProjects, setAllProjects] = useState([]);
  const [dataChanged, setDataChanged] = useState(false);

  const myDataAPI = useApi(usersApi.myData);
  const myProjectsAPI = useApi(usersApi.myProjects);

  const loadOnInit = async () => {
    try {
      setRefreshing(true);
      await myDataAPI.request();
      await getAllProjectsData();
      setRefreshing(false);
      setProjProgress(100);
    } catch (e) {
      console.log(e);
    }
  };

  const getAllProjectsData = async () => {
    if (projProgress === 0) {
      const result = await client.get("/project/myProjects");
      setAllProjects(result.data);
      if (allProjects.length > 0) {
        console.log("calling handle select", 0);
        handleSelect(allProjects[0]?.id);
      }
    }
    if (dataChanged) {
      console.log("calling handle select datachanged", selectProject?.id);
      handleSelect(selectProject?.id);
      setDataChanged(false);
    }
    return true;
  };

  const handleSelect = async (pid) => {
    setProjProgress(0);
    console.log("selected Project", pid);
    const res = allProjects.find((x) => x.id === pid);
    console.log("found", res?.status, res?.name);
    setSelectedProject(res);
    setProjProgress(100);
  };

  const handleProjectStatusChange = async (status, projId) => {
    setDataChanged(true);
    const result = await client.post(
      "/user/manager/setProjectStatus",
      {},
      {
        headers: {
          projId,
          status,
        },
      }
    );
    if (result.status === 200) {
      console.log("result staus", result.status, projProgress);
      selectProject.status = status;
      handleSelect(projId);
      ToastAndroid.show(
        result.data?.message || result.data?.nextActions,
        ToastAndroid.LONG
      );
    } else {
      ToastAndroid.show(
        result.data?.message || result.data?.nextActions,
        ToastAndroid.LONG
      );
    }
  };

  useEffect(() => {
    loadOnInit();
    getAllProjectsData();
  }, []);

  return (
    <Screen style={styles.container}>
      <ActivityIndicator visible={myDataAPI.loading} />
      <View style={styles.projectContainer}>
        <View style={styles.projectItem}>
          <Text style={styles.projectName}>Select a project to view</Text>
          {refreshing ? (
            <Text> Loading ... </Text>
          ) : allProjects?.length > 0 ? (
            <>
              <Picker
                selectedValue={selectProject.id}
                style={styles.picker}
                onValueChange={(itemValue, itemIndex) => {
                  console.log("I am clicked", itemIndex, itemValue);
                  handleSelect(itemValue);
                }}
              >
                {allProjects.map((project, idx) => {
                  return (
                    <Picker.Item
                      label={project.name}
                      value={project.id}
                      key={`${project.name}_${idx}`}
                    />
                  );
                })}
              </Picker>
            </>
          ) : (
            <Text> No Projects you have access for .. </Text>
          )}
        </View>
      </View>
      {allProjects.length > 0 && selectProject?.name ? (
        <>
          <View style={styles.projectContainer} key={`${selectProject?.name}`}>
            <View style={styles.projectItem} key={`${selectProject?.name}_1`}>
              <MaterialCommunityIcons
                name={`alpha-${selectProject?.name[0]
                  ?.toString()
                  .toLowerCase()}-circle`}
                size={24}
                color="black"
              />

              <Text style={styles.projectName}>{selectProject?.name}</Text>
              <Text style={styles.projectPer}>{`${
                selectProject?.total_progress[0]?.percentage || 0
              } %`}</Text>
            </View>

            <View style={styles.projectItem} key={`${selectProject?.name}_2`}>
              <Text style={styles.projectName}>Current status</Text>
              <>
                <Picker
                  selectedValue={selectProject?.status}
                  style={styles.picker}
                  onValueChange={(itemValue, itemIndex) => {
                    console.log(
                      "I am clicked",
                      itemIndex || "missed",
                      itemValue || "missed",
                      selectProject?.id
                    );
                    handleProjectStatusChange(itemValue, selectProject?.id);
                  }}
                >
                  <Picker.Item
                    label="In Progress"
                    value="In Progress"
                    key="In Progress"
                  />
                  <Picker.Item
                    label="Completed"
                    value="Completed"
                    key="Completed"
                  />
                  <Picker.Item label="Stopped" value="Stopped" key="Stopped" />
                </Picker>
              </>
            </View>
          </View>
        </>
      ) : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 10,
    backgroundColor: colors.light,
  },
  picker: { flex: 1, flexDirection: "row", minWidth: 180, maxWidth: 180 },
  projectContainer: {
    margin: 8,
    borderRadius: 15,
    overflow: "hidden",
    paddingBottom: 10,
  },
  projectItem: {
    flexDirection: "row",
    margin: 8,
    padding: 5,
  },
  projectName: {
    flex: 1,
    flexDirection: "row",
    paddingLeft: 0,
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
});

export default ViewProjectScreen;

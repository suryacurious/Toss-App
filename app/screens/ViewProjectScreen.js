import React, { useContext, useEffect } from "react";
import useState from "react-usestateref";
import { List } from "react-native-paper";
import {
  StyleSheet,
  Image,
  ToastAndroid,
  Text,
  View,
  FlatList,
  RefreshControl,
  ScrollView,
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
import apiUtil from "../utility/apiUtil";

const validationSchema = Yup.object().shape({
  projectName: Yup.string().required().min(5).label("Project Name"),
});

function ViewProjectScreen(props) {
  var [refreshing, setRefreshing, refreshRef] = useState(false);
  var [selectProject, setSelectedProject, selProjRef] = useState({});
  var [allProjects, setAllProjects, allProjRef] = useState([]);

  const myDataAPI = useApi(usersApi.myData);
  const myProjectsAPI = useApi(usersApi.myProjects);

  const loadOnInit = async () => {
    try {
      setRefreshing(true);
      await myDataAPI.request();
      await getAllProjectsData();
      setRefreshing(false);
    } catch (e) {
      console.log(e);
    }
  };

  const getAllProjectsData = async () => {
    const op = await myProjectsAPI.request();
    if (op?.status === 200) {
      setAllProjects(op.data);
      if (allProjRef?.current?.length && !selectProject) {
        handleSelect(allProjRef?.current[0]?.id);
      }
    }
    return true;
  };

  const handleSelect = async (pid) => {
    await getAllProjectsData();
    const res = allProjRef.current.find((x) => x.id === pid);
    // console.log("found", res?.status, res?.name);
    setSelectedProject(res);
  };

  const handleProjectStatusChange = async (status, projId) => {
    const result = await usersApi.setProjectStatus(projId, status);
    apiUtil.responseAction(result);
    handleSelect(projId);
  };

  useEffect(() => {
    loadOnInit();
    getAllProjectsData();
  }, []);

  return (
    <ScrollView
      key="root"
      style={styles.container}
      refreshControl={
        <RefreshControl
          refreshing={myDataAPI.loading || myDataAPI.loading}
          onRefresh={getAllProjectsData}
        />
      }
    >
      {/* <ActivityIndicator visible={myDataAPI.loading || myDataAPI.loading} /> */}
      <View style={styles.projectContainer}>
        <View style={styles.projectItem}>
          <Text style={styles.projectName}>Select a project to view</Text>
          {refreshing ? (
            <Text> Loading ... </Text>
          ) : allProjRef.current ? (
            <>
              <Picker
                selectedValue={selectProject?.id}
                style={styles.picker}
                onValueChange={(itemValue, itemIndex) => {
                  console.log("I am clicked", itemIndex, itemValue);
                  handleSelect(itemValue);
                }}
              >
                {allProjRef.current.map((project, idx) => {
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
      {selectProject?.name ? (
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
    </ScrollView>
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

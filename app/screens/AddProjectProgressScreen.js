import React, { Component, useContext, useEffect } from "react";
import useState from "react-usestateref";
import { Button, List } from "react-native-paper";
import dayjs from "dayjs";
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
  TextInput,
  TouchableNativeFeedback,
} from "react-native";
import { LineChart, XAxis, Grid, YAxis } from "react-native-svg-charts";
import { Avatar, Card, IconButton } from "react-native-paper";
import * as Yup from "yup";
import { ListItem, ListItemSeparator } from "../components/lists";
import {
  MaterialCommunityIcons,
  EvilIcons,
  Feather,
  Entypo,
} from "@expo/vector-icons";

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
import users from "../api/users";
import ActivityIndicator from "../components/ActivityIndicator";
import useApi from "../hooks/useApi";
import client from "../api/client";
import apiUtil from "../utility/apiUtil";
import Slider from "@react-native-community/slider";

const validationSchema = Yup.object().shape({
  taskName: Yup.string().required().label("Task Name"),
  taskPerc: Yup.number()
    .typeError("you must specify a number")
    .min(0, "Min value 0.")
    .max(100, "Max value 100.")
    .required()
    .label("Percentage"),
});

function AddProjectProgressScreen({ navigation }) {
  const [refreshing, setRefreshing, refreshingRef] = useState(false);
  const [reload, setReload, reloadRef] = useState(false);
  const [selectProject, setselectProject, selectProjectRef] = useState({});
  const [allProjects, setallProjects, allProjectsRef] = useState([]);
  const [tasksPerc, settasksPerc, tasksPercRef] = useState([]);
  const [tasksN, settasksN, tasksNRef] = useState([]);
  const [progress, setProgress, progressRef] = useState([]);
  const [showSlider, setshowSlider, showSliderRef] = useState(false);
  const [totalPerc, settotalPerc, totalPercRef] = useState(0);
  const [failedMsg, setfailedMsg, failedMsgRef] = useState("");

  const loadOnInit = async () => {
    try {
      setRefreshing(true);
      await users.myData;
      await getAllProjectsData();
      setRefreshing(false);
    } catch (e) {
      console.log(e);
    }
  };

  const getAllProjectsData = async () => {
    const op = await users.myProjects();
    // console.log("op data", op);
    if (op?.status === 200) {
      setallProjects(op?.data);
      if (allProjectsRef.current.length && !selectProjectRef.current) {
        await handleSelect(allProjectsRef.current[0]?.id);
      }
      if (selectProjectRef.current) {
        await handleSelect(selectProjectRef.current?.id);
      }
    }
    setReload(!reloadRef.current);
  };

  const handleSelect = async (pid) => {
    setRefreshing(true);
    setfailedMsg("");
    const res = allProjectsRef.current.find((x) => x.id === pid);
    const tasks = [];
    const tasksPer = [];
    res?.progress?.forEach((item) => {
      tasks.push(item.taskname);
      tasksPer.push(item.percentage);
    });
    console.log("total Perc", res?.total_progress.slice(-1)[0]?.percentage);
    setselectProject(res);
    settotalPerc(res?.total_progress.slice(-1)[0]?.percentage || 0);
    settasksN(tasks);
    settasksPerc(tasksPer);
    setRefreshing(false);
  };

  const handleSubmit = async ({ taskName, taskPerc }) => {
    setfailedMsg("");
    console.log(taskName, taskPerc);
    setProgress(0);

    const result = await users.addTask(
      selectProjectRef.current?.id,
      taskName,
      taskPerc
    );
    setfailedMsg(result.data?.message || result.data?.nextActions);
    setProgress(100);
    await getAllProjectsData();
  };

  const handleSlider = async (perc) => {
    setProgress(0);
    const result = await users.addTotalPerc(selectProjectRef.current?.id, perc);
    setProgress(100);
    await getAllProjectsData();
  };

  useEffect(() => {
    loadOnInit();
  }, []);

  return (
    <ScrollView
      key="root"
      style={styles.container}
      refreshControl={
        <RefreshControl
          refreshing={refreshingRef.current || progressRef.current === 0}
          onRefresh={async () => {
            await loadOnInit();
          }}
        />
      }
    >
      {/* <ActivityIndicator visible={refreshingRef.current} /> */}
      <View style={styles.projectContainer}>
        <View style={styles.projectItem}>
          <Text style={styles.projectName}>Select a project to view</Text>
          {refreshingRef.current ? (
            <Text> Loading ... </Text>
          ) : allProjectsRef.current ? (
            <>
              <Picker
                selectedValue={selectProjectRef.current?.id}
                style={styles.picker}
                onValueChange={(itemValue, itemIndex) => {
                  console.log("I am clicked", itemIndex, itemValue);
                  handleSelect(itemValue);
                }}
              >
                {allProjectsRef.current?.map((project, idx) => {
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

      {selectProjectRef.current?.id ? (
        <>
          <View
            style={styles.projectContainer}
            key={`${selectProjectRef.current?.name}`}
          >
            <React.Fragment key="Tasks Progress">
              <Card style={styles.projectContainer}>
                <View style={styles.projectItem}>
                  <MaterialCommunityIcons
                    name={`alpha-${selectProjectRef.current?.name[0]
                      ?.toString()
                      .toLowerCase()}-circle`}
                    size={24}
                    color="black"
                  />
                  <Text style={styles.graphHead}>
                    {selectProjectRef.current?.name} tasks progress
                  </Text>
                  <Text
                    style={styles.projectPer}
                    onPress={() => setshowSlider(!showSliderRef.current)}
                  >
                    {totalPercRef.current} %
                  </Text>
                </View>
                <View>
                  {showSliderRef.current && (
                    <Slider
                      style={styles.slider}
                      minimumValue={0}
                      maximumValue={100}
                      thumbTintColor="black"
                      step={1}
                      value={totalPercRef.current}
                      minimumTrackTintColor="blue"
                      maximumTrackTintColor="gray"
                      onValueChange={(value) => settotalPerc(value)}
                      onSlidingComplete={(value) => {
                        settotalPerc(value);
                        handleSlider(value);
                      }}
                    />
                  )}
                </View>
                {refreshingRef.current ? (
                  <Text style={styles.projectName}>{"Loading..."}</Text>
                ) : tasksPercRef.current.length ? (
                  <View style={{ height: 200, padding: 20 }}>
                    <LineChart
                      style={{ flex: 1 }}
                      data={tasksPercRef.current}
                      gridMin={0}
                      contentInset={{ top: 10, bottom: 10 }}
                      svg={{ stroke: "rgb(134, 65, 244)" }}
                    >
                      <Grid />
                    </LineChart>
                    <XAxis
                      style={{ marginHorizontal: -10 }}
                      data={tasksPercRef.current}
                      formatLabel={(value, index) => tasksNRef.current[index]}
                      contentInset={{ left: 10, right: 10 }}
                      svg={{ fontSize: 4, fill: "black" }}
                    />
                  </View>
                ) : (
                  <Text>No tasks progress data !" </Text>
                )}
              </Card>
            </React.Fragment>

            <React.Fragment key="Add task Progress">
              <Form
                initialValues={{ subjectEmail: "", subjectName: "" }}
                onSubmit={handleSubmit}
                validationSchema={validationSchema}
              >
                <ErrorMessage
                  error={failedMsgRef.current}
                  visible={failedMsgRef.current.length}
                />
                <FormField
                  autoCapitalize="none"
                  autoCorrect={true}
                  icon="rename-box"
                  label="Name"
                  name="taskName"
                  placeholder="Name of task"
                />
                <FormField
                  autoCapitalize="none"
                  autoCorrect={false}
                  label="Percentage"
                  icon="percent"
                  keyboardType="numeric"
                  name="taskPerc"
                  placeholder="Percentage completed"
                />

                <SubmitButton
                  title="Add progress"
                  disabled={progressRef.current === 0 ? true : false}
                />
              </Form>
            </React.Fragment>

            <React.Fragment key="Total progress"></React.Fragment>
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
    flex: 3,
    flexDirection: "row",
    paddingLeft: 5,
    maxWidth: 500,
  },
  projectPer: {
    flex: 1,
    flexDirection: "row",
    alignItems: "flex-end",
    alignContent: "flex-end",
    alignSelf: "flex-end",
    marginRight: 1,
    textAlign: "right",
    color: colors.black,
  },
  traitDesc: {
    color: colors.grey,
    marginLeft: 30,
    marginRight: 10,
  },
  graphHead: {
    fontWeight: "bold",
  },
});

export default AddProjectProgressScreen;

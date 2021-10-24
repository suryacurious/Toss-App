import React, { useEffect } from "react";
import {
  FlatList,
  StyleSheet,
  View,
  ScrollView,
  Text,
  RefreshControl,
} from "react-native";
import { Avatar, Card, IconButton } from "react-native-paper";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Rating, AirbnbRating } from "react-native-ratings";
import { LineChart, XAxis, Grid, YAxis } from "react-native-svg-charts";
import { AreaChart, BarChart } from "react-native-svg-charts";
import * as shape from "d3-shape";
import { ProgressCircle } from "react-native-svg-charts";

import dayjs from "dayjs";

import ActivityIndicator from "../components/ActivityIndicator";
import Button from "../components/Button";
import colors from "../config/colors";
import usersApi from "../api/users";
import routes from "../navigation/routes";
import Screen from "../components/Screen";
import AppText from "../components/Text";
import useApi from "../hooks/useApi";
import client from "../api/client";

function ListingsScreen({ navigation }) {
  const [refreshing, setRefreshing] = React.useState(false);

  const myDataAPI = useApi(usersApi.myData);

  const punchInAPI = useApi(usersApi.punchIn);
  const punchOutAPI = useApi(usersApi.punchOut);

  const myProjectsAPI = useApi(usersApi.myProjects);

  const tasks = [];
  const tasksPer = [];

  const loadOnInit = async () => {
    try {
      await myProjectsAPI.request();
      await myDataAPI.request();
    } catch (e) {
      console.log(e);
    }
  };

  const userData = async () => {
    const result = await client.get("/user/me");
    return result.data;
  };

  const addPunchIn = () => {
    punchInAPI.request();
    loadOnInit();
  };

  const addPunchOut = () => {
    punchOutAPI.request();
    loadOnInit();
  };

  const onRefresh = React.useCallback(async () => {
    try {
      await loadOnInit();
      setRefreshing(false);
    } catch (e) {
      console.log(e);
    }
  });

  useEffect(() => {
    loadOnInit();
    userData();
  }, []);

  return (
    <ScrollView
      key="root"
      style={styles.container}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
    >
      {/* <ActivityIndicator visible={myDataAPI.loading || myProjectsAPI.loading} /> */}
      <View key="items">
        <React.Fragment key="main">
          <React.Fragment key="Punch">
            <Screen style={styles.screen}>
              <View style={styles.punchContainer}>
                <Card style={styles.punchIn} onPress={addPunchIn}>
                  <Card.Title
                    title="Punch In"
                    subtitle={
                      myDataAPI.loading
                        ? "Loading..."
                        : userData === null
                        ? myDataAPI.request
                        : typeof myDataAPI?.data?.punchin === "string" ||
                          typeof myDataAPI?.data?.punchin === "object"
                        ? dayjs(myDataAPI?.data?.punchin || "Load").isValid()
                          ? dayjs(myDataAPI?.data?.punchin || "Load").format(
                              "MMM D, YYYY h:mm a"
                            )
                          : "No record today"
                        : "No record today"
                    }
                  />
                </Card>
                <View style={{ flex: 0.2 }} />
                <Card style={styles.punchOut} onPress={addPunchOut}>
                  <Card.Title
                    title="Punch Out"
                    subtitle={
                      myDataAPI.loading
                        ? "Loading..."
                        : userData === null
                        ? myDataAPI.request
                        : typeof myDataAPI?.data?.punchout === "string" ||
                          typeof myDataAPI?.data?.punchout === "object"
                        ? dayjs(myDataAPI?.data?.punchout || "Load").isValid()
                          ? dayjs(myDataAPI?.data?.punchout || "Load").format(
                              "MMM D, YYYY h:mm a"
                            )
                          : "No record today"
                        : "No record today"
                    }
                  />
                </Card>
              </View>
            </Screen>
          </React.Fragment>

          <React.Fragment key="Projects">
            <Card style={styles.projectContainer}>
              <Card.Title title="Projects Involved" />
              {myProjectsAPI?.loading ? (
                <Text style={styles.projectName}>{"Loading ..."}</Text>
              ) : myProjectsAPI?.data ? (
                myProjectsAPI?.data.map((project, idx) => (
                  <View
                    style={styles.projectItem}
                    key={`${project.name}_${idx} `}
                  >
                    <MaterialCommunityIcons
                      name={`alpha-${project.name
                        .charAt(0)
                        .toLowerCase()}-circle`}
                      size={24}
                      color="black"
                    />

                    <Text style={styles.projectName}>{project.name}</Text>
                    <Text style={styles.projectPer}>{`${
                      project?.total_progress[0]?.percentage || 0
                    } %`}</Text>
                  </View>
                ))
              ) : (
                <Text>No Projects data !" </Text>
              )}
            </Card>
          </React.Fragment>

          <React.Fragment key="Traits">
            <Card style={styles.projectContainer}>
              <Card.Title title="Traits" />
              {myDataAPI.loading ? (
                <Text style={styles.projectName}>{"Loading..."}</Text>
              ) : myDataAPI?.data?.ratings ? (
                myDataAPI?.data?.ratings?.map((rating, idx) => (
                  <React.Fragment key={`${rating.trait}_${idx}`}>
                    <View style={styles.projectItem}>
                      <MaterialCommunityIcons
                        name="professional-hexagon"
                        size={24}
                        color="black"
                      />
                      <Text style={styles.projectName}>{rating.trait}</Text>
                      <Rating
                        ratingCount={5}
                        startingValue={rating.level}
                        imageSize={20}
                        readonly
                      />
                    </View>
                    <Text style={styles.traitDesc}>{rating.desc}</Text>
                  </React.Fragment>
                ))
              ) : null}
            </Card>
          </React.Fragment>

          <React.Fragment key="Tasks Progress">
            <Card style={styles.projectContainer}>
              <Card.Title title="Tasks Progress" style={styles.graphHead} />
              {myProjectsAPI.loading ? (
                <Text style={styles.projectName}>{"Loading..."}</Text>
              ) : myProjectsAPI?.data ? (
                myProjectsAPI?.data.forEach((project) => {
                  project.progress.forEach((item) => {
                    tasks.push(item.taskname);
                    tasksPer.push(item.percentage);
                  });
                  // console.log("per", tasksPer);
                  // console.log("tasks", tasks);
                })
              ) : (
                console.log(myProjectsAPI.data)
              )}
              {tasksPer ? (
                <View style={{ height: 200, padding: 20 }}>
                  <LineChart
                    style={{ flex: 1 }}
                    data={tasksPer}
                    gridMin={0}
                    contentInset={{ top: 10, bottom: 10 }}
                    svg={{ stroke: "rgb(134, 65, 244)" }}
                  >
                    <Grid />
                  </LineChart>
                  <XAxis
                    style={{ marginHorizontal: -10 }}
                    data={tasksPer}
                    formatLabel={(value, index) => tasks[index]}
                    contentInset={{ left: 10, right: 10 }}
                    svg={{ fontSize: 4, fill: "black" }}
                  />
                </View>
              ) : null}
            </Card>
          </React.Fragment>
        </React.Fragment>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    backgroundColor: colors.light,
  },
  graphHead: {
    paddingBottom: 0,
    flexDirection: "row",
  },
  graph: {
    paddingVertical: 10,
    paddingBottom: 5,
    marginTop: 0,
    height: 200,
  },
  punchContainer: {
    flexDirection: "row",
    padding: 15,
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
  },
  projectItem: {
    flexDirection: "row",
    marginLeft: 10,
    padding: 5,
  },
  projectName: {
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
  punchIn: {
    flex: 1,
    borderRadius: 15,
  },
  punchOut: {
    flex: 1,
    borderRadius: 15,
  },
});

export default ListingsScreen;

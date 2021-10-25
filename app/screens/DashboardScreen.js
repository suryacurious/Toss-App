import React, { Component, useEffect } from "react";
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
import apiUtil from "../utility/apiUtil";

class DashboardScreen extends Component {
  constructor(props) {
    super(props);
    this.state = {
      refreshing: true,
      tasksN: [],
      tasksPerc: [],
      userDetails: {},
      myProjects: [],
    };
  }

  componentDidMount() {
    console.log("Mounted dahboard");
    this.loadOnInit();
  }

  async loadOnInit() {
    try {
      await Promise.all([this.userData(), this.myProjects()]);
    } catch (e) {
      console.log(e);
    }
  }

  async userData() {
    console.log("calling uD");
    this.setState({ refreshing: true });
    const result = await usersApi.myData();
    this.setState({ userDetails: result.data });
    this.setState({ refreshing: false });
    return this.state.userDetails;
  }

  async myProjects() {
    this.setState({ refreshing: true });
    const tasks = [];
    const tasksPer = [];
    const projects = await usersApi.myProjects();
    projects?.data?.forEach((project) => {
      project?.progress?.forEach((item) => {
        tasks.push(item.taskname);
        tasksPer.push(item.percentage);
      });
    });
    this.setState({
      myProjects: projects?.data,
      tasksN: tasks,
      tasksPerc: tasksPer,
    });
    this.setState({ refreshing: false });
  }

  async addPunchIn() {
    const result = await usersApi.punchIn();
    apiUtil.responseAction(result);
    await this.loadOnInit();
  }

  async addPunchOut() {
    const result = await usersApi.punchOut();
    apiUtil.responseAction(result);
    await this.loadOnInit();
  }

  render() {
    this.loadOnInit;
    return (
      <ScrollView
        key="root"
        style={styles.container}
        refreshControl={
          <RefreshControl
            refreshing={this.state.refreshing}
            onRefresh={async () => {
              await this.loadOnInit();
            }}
          />
        }
      >
        {/* <ActivityIndicator visible={myDataAPI.loading || myProjectsAPI.loading} /> */}
        <View key="items">
          <React.Fragment key="main">
            <React.Fragment key="Punch">
              <Screen style={styles.screen}>
                <View style={styles.punchContainer}>
                  <Card style={styles.punchIn} onPress={this.addPunchIn}>
                    <Card.Title
                      title="Punch In"
                      subtitle={
                        this.state.refreshing
                          ? "Loading..."
                          : typeof this.state.userDetails?.punchin ===
                              "string" ||
                            typeof this.state.userDetails?.punchin === "object"
                          ? dayjs(
                              this.state.userDetails?.punchin || "Load"
                            ).isValid()
                            ? dayjs(
                                this.state.userDetails?.punchin || "Load"
                              ).format("MMM D, YYYY h:mm a")
                            : "No record today"
                          : "No record today"
                      }
                    />
                  </Card>
                  <View style={{ flex: 0.2 }} />
                  <Card style={styles.punchOut} onPress={this.addPunchOut}>
                    <Card.Title
                      title="Punch Out"
                      subtitle={
                        this.state.refreshing
                          ? "Loading..."
                          : typeof this.state.userDetails?.punchout ===
                              "string" ||
                            typeof this.state.userDetails?.punchout === "object"
                          ? dayjs(
                              this.state.userDetails?.punchout || "Load"
                            ).isValid()
                            ? dayjs(
                                this.state.userDetails?.punchout || "Load"
                              ).format("MMM D, YYYY h:mm a")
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
                {this.state.refreshing ? (
                  <Text style={styles.projectName}>{"Loading ..."}</Text>
                ) : this.state.myProjects ? (
                  this.state.myProjects?.map((project, idx) => (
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
                ) : this.loadOnInit() ? (
                  <Text>No Projects data ! </Text>
                ) : (
                  <Text>No Projects data ! </Text>
                )}
              </Card>
            </React.Fragment>

            <React.Fragment key="Traits">
              <Card style={styles.projectContainer}>
                <Card.Title title="Traits" />
                {this.state.refreshing ? (
                  <Text style={styles.projectName}>{"Loading..."}</Text>
                ) : this.state.userDetails?.ratings ? (
                  this.state.userDetails?.ratings?.map((rating, idx) => (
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
                {this.state.refreshing ? (
                  <Text style={styles.projectName}>{"Loading..."}</Text>
                ) : this.state.tasksPerc ? (
                  <View style={{ height: 200, padding: 20 }}>
                    <LineChart
                      style={{ flex: 1 }}
                      data={this.state.tasksPerc}
                      gridMin={0}
                      contentInset={{ top: 10, bottom: 10 }}
                      svg={{ stroke: "rgb(134, 65, 244)" }}
                    >
                      <Grid />
                    </LineChart>
                    <XAxis
                      style={{ marginHorizontal: -10 }}
                      data={this.state.tasksPerc}
                      formatLabel={(value, index) => this.state.tasksN[index]}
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

export default DashboardScreen;

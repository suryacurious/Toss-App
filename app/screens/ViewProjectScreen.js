import React, { Component, useContext, useEffect, useState } from "react";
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

class ViewProjectScreen extends Component {
  constructor(props) {
    super(props);
    this.state = {
      refreshing: false,
      selectProject: {},
      allProjects: [],
    };
  }

  componentDidMount() {
    console.log("componentDidMount", this.state);
    this.loadOnInit();
    this.getAllProjectsData();
  }

  loadOnInit = async () => {
    try {
      this.setState({ refreshing: true });
      await usersApi.myData;
      await this.getAllProjectsData();
      this.setState({ refreshing: false });
    } catch (e) {
      console.log(e);
    }
  };

  async getAllProjectsData() {
    const op = await usersApi.myProjects();
    console.log("op data", op);
    if (op?.status === 200) {
      this.setState({ allProjects: op.data });
      if (this.state.allProjects.length && !this.state.selectProject) {
        await this.handleSelect(this.state.allProjects[0]?.id);
      }
    }
    return true;
  }

  async handleSelect(pid) {
    await this.getAllProjectsData();
    const res = this.state.allProjects.find((x) => x.id === pid);
    this.setState({ selectProject: res });
    return;
  }

  async handleProjectStatusChange(status, projId) {
    const result = await usersApi.setProjectStatus(projId, status);
    apiUtil.responseAction(result);
    this.handleSelect(projId);
  }

  render() {
    console.log("state data", this.state);
    return (
      <ScrollView
        key="root"
        style={styles.container}
        refreshControl={
          <RefreshControl
            refreshing={this.state.refreshing}
            onRefresh={this.getAllProjectsData}
          />
        }
      >
        {/* <ActivityIndicator visible={myDataAPI.loading || myDataAPI.loading} /> */}
        <View style={styles.projectContainer}>
          <View style={styles.projectItem}>
            <Text style={styles.projectName}>Select a project to view</Text>
            {this.state.refreshing ? (
              <Text> Loading ... </Text>
            ) : this.state.allProjects ? (
              <>
                <Picker
                  selectedValue={this.state.selectProject?.id}
                  style={styles.picker}
                  onValueChange={(itemValue, itemIndex) => {
                    console.log("I am clicked", itemIndex, itemValue);
                    this.handleSelect(itemValue);
                  }}
                >
                  {this.state.allProjects?.map((project, idx) => {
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
        {this.state.selectProject?.name ? (
          <>
            <View
              style={styles.projectContainer}
              key={`${this.state.selectProject?.name}`}
            >
              <View
                style={styles.projectItem}
                key={`${this.state.selectProject?.name}_1`}
              >
                <MaterialCommunityIcons
                  name={`alpha-${this.state.selectProject?.name[0]
                    ?.toString()
                    .toLowerCase()}-circle`}
                  size={24}
                  color="black"
                />

                <Text style={styles.projectName}>
                  {this.state.selectProject?.name}
                </Text>
                <Text style={styles.projectPer}>{`${
                  this.state.selectProject?.total_progress[0]?.percentage || 0
                } %`}</Text>
              </View>

              <View
                style={styles.projectItem}
                key={`${this.state.selectProject?.name}_2`}
              >
                <Text style={styles.projectName}>Current status</Text>
                <>
                  <Picker
                    selectedValue={this.state.selectProject?.status}
                    style={styles.picker}
                    onValueChange={(itemValue, itemIndex) => {
                      console.log(
                        "I am clicked",
                        itemIndex || "missed",
                        itemValue || "missed",
                        this.state.selectProject?.id
                      );
                      this.handleProjectStatusChange(
                        itemValue,
                        this.state.selectProject?.id
                      );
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
                    <Picker.Item
                      label="Stopped"
                      value="Stopped"
                      key="Stopped"
                    />
                  </Picker>
                </>
              </View>
            </View>
          </>
        ) : null}
      </ScrollView>
    );
  }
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

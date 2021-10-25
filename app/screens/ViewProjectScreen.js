import React, { Component, useContext, useEffect, useState } from "react";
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
      changeTeamLead: false,
      newTeamLead: "",
      changeProjectName: false,
      newProjectName: "",
      addTeamMember: false,
      newTeamMember: "",
      technologies: [{ id: Math.random(), name: "" }],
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

  async handleSubmitTech() {
    this.setState({ refreshing: true });
    console.log("tech", this.state.technologies);

    this.state.technologies?.forEach(async (tech) => {
      const result = await usersApi.addProjectTech(
        this.state.selectProject?.id,
        true,
        tech.name
      );
      apiUtil.responseAction(result);
    });
    this.getAllProjectsData();
    this.setState({ refreshing: false });
  }

  handleChangeTechInput(id, name) {
    const newInputFields = this.state.technologies?.map((tech) => {
      if (tech.id === id) {
        tech["name"] = name;
      }
      return tech;
    });
    this.setState({ technologies: newInputFields });
    console.log(this.state.technologies);
  }

  handleAddTechFields() {
    let op = this.state.technologies;
    op.push({
      id: Math.random(),
      name: "newTag",
    });
    console.log("new op", op);
    this.setState({
      technologies: op,
    });
  }

  async handleRemoveTechnology(id) {
    this.setState({ refreshing: true });
    const values = this.state.technologies?.filter(function (obj) {
      return obj.id !== id;
    });
    const result = await usersApi.addProjectTech(
      this.state.selectProject?.id,
      false,
      this.state.technologies.find((x) => x.id === id).name
    );
    apiUtil.responseAction(result);
    await this.getAllProjectsData();
    this.setState({ technologies: values, refreshing: false });
  }

  async handleTeamLeadChange() {
    console.log("Value:: ", this.state.newTeamLead);
    const op = await usersApi.changeProjectLead(
      this.state.selectProject?.id,
      this.state.newTeamLead
    );
    apiUtil.responseAction(op);
    this.setState({ newTeamLead: "", changeTeamLead: false });
    this.getAllProjectsData();
  }

  async handleAddMember() {
    this.setState({ refreshing: true });
    console.log("Value:: ", this.state.newTeamMember);
    const op = await usersApi.addProjectMem(
      this.state.selectProject?.id,
      this.state.newTeamMember
    );
    apiUtil.responseAction(op);
    this.setState({
      newTeamMember: "",
      addTeamMember: false,
      refreshing: false,
    });
    await this.getAllProjectsData();
  }

  async handleProjectNameChange() {
    this.setState({ refreshing: true });
    console.log("Value:: ", this.state.newProjectName);
    const op = await usersApi.changeProjectName(
      this.state.selectProject?.id,
      this.state.newProjectName
    );
    apiUtil.responseAction(op);
    this.setState({ newProjectName: "", changeProjectName: false });
    await getAllProjectsData();
    this.setState({ refreshing: false });
  }

  async deleteMember(member) {
    this.setState({ refreshing: true });
    const op = await usersApi.deleteProjectMember(
      this.state.selectProject?.id,
      member
    );
    apiUtil.responseAction(op);
    await this.getAllProjectsData();
    this.setState({ refreshing: false });
  }

  async getAllProjectsData() {
    const op = await usersApi.myProjects();
    // console.log("op data", op);
    if (op?.status === 200) {
      this.setState({ allProjects: op.data });
      if (this.state.allProjects.length && !this.state.selectProject) {
        await this.handleSelect(this.state.allProjects[0]?.id);
      }
      if (this.state.selectProject) {
        await this.handleSelect(this.state.selectProject?.id);
      }
    }
    return true;
  }

  async handleSelect(pid) {
    const res = this.state.allProjects.find((x) => x.id === pid);
    this.setState({ selectProject: res });
    let techs = [];
    console.log("Technologies", this.state.selectProject?.technologies);
    if (this.state.selectProject?.technologies?.length) {
      this.state.selectProject?.technologies?.forEach((t, idx) => {
        techs.push({ id: idx + 1, name: t });
      });
    }
    this.setState({ technologies: techs, refreshing: false });
    return;
  }

  async handleProjectStatusChange(status, projId) {
    const result = await usersApi.setProjectStatus(projId, status);
    apiUtil.responseAction(result);
    await this.getAllProjectsData();
  }

  render() {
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
        {/* <ActivityIndicator visible={this.state.refreshing} /> */}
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

        {this.state.selectProject?.id ? (
          <>
            <View
              style={styles.projectContainer}
              key={`${this.state.selectProject?.name}`}
            >
              {/* TODO , Add delete project option */}
              <React.Fragment key={"Project Name"}>
                {this.state.changeProjectName === false ? (
                  <View style={styles.projectItem} key={`1`}>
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
                    <Feather
                      name="edit-3"
                      size={24}
                      color="black"
                      style={styles.projectPer}
                      onPress={() => {
                        this.setState({
                          changeProjectName: !this.state.changeProjectName,
                        });
                      }}
                    />
                  </View>
                ) : (
                  <View style={styles.projectItem} key={`1`}>
                    <TextInput
                      ref="newProjectName"
                      placeholder="Enter new project name"
                      style={styles.projectName}
                      keyboardType={"default"}
                      autoFocus={true}
                      onFocus={(text) =>
                        this.setState({ newProjectName: text })
                      }
                      focusable={true}
                    />
                    <Feather
                      name="check"
                      size={24}
                      color="black"
                      style={styles.projectPer}
                      onPress={() => this.handleProjectNameChange()}
                    />
                    <Entypo
                      name="cross"
                      size={24}
                      color="black"
                      style={styles.projectPer}
                      onPress={() => {
                        this.setState({
                          changeProjectName: !this.state.changeProjectName,
                        });
                      }}
                    />
                  </View>
                )}
              </React.Fragment>

              <View style={styles.projectItem} key={`current status`}>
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

              <React.Fragment key={"Team Lead"}>
                <Text style={styles.projectName}>Team Lead</Text>
                {this.state.changeTeamLead === false ? (
                  <View style={styles.projectItem} key={`3`}>
                    <Text>{this.state.selectProject?.teamLead}</Text>
                    <Feather
                      name="edit-3"
                      size={24}
                      color="black"
                      style={styles.projectPer}
                      onPress={() => {
                        this.setState({
                          changeTeamLead: !this.state.changeTeamLead,
                        });
                      }}
                    />
                  </View>
                ) : (
                  <View style={styles.projectItem} key={`3`}>
                    <TextInput
                      ref="newTeamLead"
                      placeholder="Enter new team lead email"
                      style={styles.projectName}
                      keyboardType={"email-address"}
                      autoFocus={true}
                      onChangeText={(text) =>
                        this.setState({ newTeamLead: text })
                      }
                    />
                    <Feather
                      name="check"
                      size={24}
                      color="black"
                      style={styles.projectPer}
                      onPress={() => this.handleTeamLeadChange()}
                    />
                    <Entypo
                      name="cross"
                      size={24}
                      color="black"
                      style={styles.projectPer}
                      onPress={() => {
                        this.setState({
                          changeTeamLead: !this.state.changeTeamLead,
                          newTeamLead: "",
                        });
                      }}
                    />
                  </View>
                )}
              </React.Fragment>

              <React.Fragment key={"Team Members"}>
                <View style={styles.projectItem} key={`4`}>
                  <Text style={styles.projectName}>Team Members</Text>
                  <Feather
                    name="plus"
                    size={24}
                    color="black"
                    style={styles.projectPer}
                    onPress={() => {
                      this.setState({
                        addTeamMember: !this.state.addTeamMember,
                      });
                    }}
                  />
                </View>

                {this.state.addTeamMember === false ? (
                  this.state.selectProject?.members?.length ? (
                    this.state.selectProject?.members?.map((user) => {
                      console.log(user);
                      return (
                        <>
                          <View style={styles.projectItem} key={`4`}>
                            <Text style={styles.projectName}>
                              {user?.member}
                            </Text>
                            <MaterialCommunityIcons
                              style={styles.projectPer}
                              name={"delete"}
                              size={24}
                              color="black"
                              onPress={() => {
                                this.deleteMember(user?.member);
                              }}
                            />
                          </View>
                          {dayjs(user?.created).isValid && (
                            <Text style={styles.traitDesc}>
                              {dayjs(user?.created).format("MMM D, YYYY")}
                            </Text>
                          )}
                        </>
                      );
                    })
                  ) : (
                    <Text style={styles.projectName}>
                      No members in this project
                    </Text>
                  )
                ) : (
                  <View style={styles.projectItem} key={`5`}>
                    <TextInput
                      ref="newTeamMember"
                      placeholder="New member email (case Sensitive)"
                      style={styles.projectName}
                      keyboardType={"email-address"}
                      onChangeText={(text) =>
                        this.setState({
                          newTeamMember: text,
                        })
                      }
                    />
                    <Feather
                      name="check"
                      size={24}
                      color="black"
                      style={styles.projectPer}
                      onPress={() => this.handleAddMember()}
                    />

                    <Entypo
                      name="cross"
                      size={24}
                      color="black"
                      style={styles.projectPer}
                      onPress={() => {
                        this.setState({
                          addTeamMember: !this.state.addTeamMember,
                          newTeamMember: "",
                        });
                      }}
                    />
                  </View>
                )}
              </React.Fragment>

              <React.Fragment key={"Technologies"}>
                {this.state.technologies?.length ? (
                  <>
                    <Text style={styles.projectName}>Technologies</Text>
                    {this.state.technologies?.map((user, idx) => {
                      return (
                        <React.Fragment>
                          <View
                            style={styles.projectItem}
                            key={`4_${user.name}_${user.id}`}
                          >
                            <TextInput
                              ref="technology"
                              key={`tech_${user.name}_${user.id}`}
                              style={styles.projectName}
                              defaultValue={user.name}
                              onEndEditing={(tech) => {
                                console.log(tech?.nativeEvent?.text);
                                this.handleChangeTechInput(
                                  user.id,
                                  tech?.nativeEvent?.text
                                );
                              }}
                            />
                            {idx + 1 === this.state.technologies.length ? (
                              <Feather
                                key={`plus_${idx}`}
                                name="plus"
                                size={24}
                                style={styles.projectPer}
                                color="black"
                                onPress={() => this.handleAddTechFields()}
                              />
                            ) : null}
                            <Feather
                              key={`minus_${idx}`}
                              name="minus"
                              size={24}
                              style={styles.projectPer}
                              color="black"
                              onPress={() =>
                                this.handleRemoveTechnology(user.id)
                              }
                            />
                          </View>
                          {idx + 1 === this.state.technologies.length ? (
                            <TouchableNativeFeedback
                              key={`Touch_${idx}`}
                              onPress={() => this.handleSubmitTech()}
                            >
                              <Button style={styles.projectPer}>
                                Update Technologies
                              </Button>
                            </TouchableNativeFeedback>
                          ) : null}
                        </React.Fragment>
                      );
                    })}
                  </>
                ) : (
                  <>
                    <View style={styles.projectItem} key={`4`}>
                      <Text style={styles.projectName}>Technologies</Text>
                      <Feather
                        key={`plus`}
                        name="plus"
                        size={24}
                        style={styles.projectPer}
                        color="black"
                        onPress={() => this.handleAddTechFields()}
                      />
                    </View>
                    <Text style={styles.projectName}>No Technologies</Text>
                  </>
                )}
              </React.Fragment>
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
});

export default ViewProjectScreen;

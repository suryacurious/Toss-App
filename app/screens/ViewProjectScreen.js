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

function ViewProjectScreen({ navigation }) {
  const [refreshing, setRefreshing, refreshingRef] = useState(false);
  const [reload, setReload, reloadRef] = useState(false);
  const [selectProject, setselectProject, selectProjectRef] = useState({});
  const [allProjects, setallProjects, allProjectsRef] = useState([]);
  const [changeTeamLead, setchangeTeamLead, changeTeamLeadRef] =
    useState(false);
  const [newTeamLead, setnewTeamLead, newTeamLeadRef] = useState("");
  const [changeProjectName, setchangeProjectName, changeProjectNameRef] =
    useState(false);
  const [newProjectName, setnewProjectName, newProjectNameRef] = useState("");
  const [addTeamMember, setaddTeamMember, addTeamMemberRef] = useState(false);
  const [newTeamMember, setnewTeamMember, newTeamMemberRef] = useState("");
  const [technologies, settechnologies, technologiesRef] = useState([
    { id: Math.random(), name: "" },
  ]);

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

  const handleSubmitTech = async () => {
    setRefreshing(true);
    console.log("tech", technologiesRef.current);

    technologiesRef.current?.forEach(async (tech) => {
      await users.addProjectTech(selectProjectRef.current?.id, true, tech.name);
    });
    await getAllProjectsData();
    setReload(!reloadRef.current);
    setRefreshing(false);
  };

  const handleChangeTechInput = (id, name) => {
    const newInputFields = technologiesRef.current?.map((tech) => {
      if (tech.id === id) {
        tech["name"] = name;
      }
      return tech;
    });
    settechnologies(newInputFields);
    console.log(technologiesRef.current);
  };

  const handleAddTechFields = () => {
    let op = technologiesRef.current;
    op.push({
      id: Math.random(),
      name: "newTag",
    });
    console.log("new op", op);
    settechnologies(op);
    setReload(!reloadRef.current);
  };

  const handleRemoveTechnology = async (id) => {
    setRefreshing(true);
    const values = technologiesRef.current?.filter(function (obj) {
      return obj.id !== id;
    });
    const newTech = selectProjectRef.current?.technologies?.find(
      (x) => x === technologiesRef.current.find((x) => x.id === id).name
    );
    if (newTech) {
      await users.addProjectTech(
        selectProjectRef.current?.id,
        false,
        technologiesRef.current.find((x) => x.id === id).name
      );
      await getAllProjectsData();
    }
    settechnologies(values);
    setRefreshing(false);
  };

  const handleTeamLeadChange = async () => {
    setRefreshing(true);
    console.log("Value:: ", newTeamLeadRef.current);
    await users.changeProjectLead(
      selectProjectRef.current?.id,
      newTeamLeadRef.current
    );
    setnewTeamLead("");
    setchangeTeamLead(false);
    await getAllProjectsData();
    setRefreshing(false);
  };

  const handleAddMember = async () => {
    setRefreshing(true);
    console.log("Value:: ", newTeamMemberRef.current);
    await users.addProjectMem(
      selectProjectRef.current?.id,
      newTeamMemberRef.current
    );
    setnewTeamMember("");
    setaddTeamMember(false);
    setRefreshing(false);
    await getAllProjectsData();
  };

  const handleProjectNameChange = async () => {
    setRefreshing(true);
    console.log("Value:: ", newProjectNameRef.current);
    await users.changeProjectName(
      selectProjectRef.current?.id,
      newProjectNameRef.current
    );
    setnewProjectName("");
    setchangeProjectName(false);
    await getAllProjectsData();
    setRefreshing(false);
  };

  const deleteMember = async (member) => {
    setRefreshing(true);
    await users.deleteProjectMember(selectProjectRef.current?.id, member);
    await getAllProjectsData();
    setRefreshing(false);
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
    const res = allProjectsRef.current.find((x) => x.id === pid);
    setselectProject(res);
    let techs = [];
    console.log("Technologies", selectProjectRef.current?.technologies);
    if (selectProjectRef.current?.technologies?.length) {
      selectProjectRef.current?.technologies?.forEach((t, idx) => {
        techs.push({ id: idx + 1, name: t });
      });
    }
    settechnologies(techs);
    setRefreshing(false);
  };

  const handleProjectStatusChange = async (status, projId) => {
    setRefreshing(true);
    await users.setProjectStatus(projId, status);
    await getAllProjectsData();
    setRefreshing(false);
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
          refreshing={refreshingRef.current}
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
            {/* TODO , Add delete project option */}
            <React.Fragment key={"Project Name"}>
              {changeProjectNameRef.current === false ? (
                <View style={styles.projectItem} key={`1`}>
                  <MaterialCommunityIcons
                    name={`alpha-${selectProjectRef.current?.name[0]
                      ?.toString()
                      .toLowerCase()}-circle`}
                    size={24}
                    color="black"
                  />

                  <Text style={styles.projectName}>
                    {selectProjectRef.current?.name}
                  </Text>
                  <Feather
                    name="edit-3"
                    size={24}
                    color="black"
                    style={styles.projectPer}
                    onPress={() => {
                      setchangeProjectName(!changeProjectNameRef.current);
                    }}
                  />
                </View>
              ) : (
                <View style={styles.projectItem} key={`1`}>
                  <TextInput
                    placeholder="Enter new project name"
                    style={styles.projectName}
                    keyboardType={"default"}
                    autoFocus={true}
                    onChangeText={(text) => setnewProjectName(text)}
                    focusable={true}
                  />
                  <Feather
                    name="check"
                    size={24}
                    color="black"
                    style={styles.projectPer}
                    onPress={() => handleProjectNameChange()}
                  />
                  <Entypo
                    name="cross"
                    size={24}
                    color="black"
                    style={styles.projectPer}
                    onPress={() => {
                      setchangeProjectName(!changeProjectNameRef.current);
                    }}
                  />
                </View>
              )}
            </React.Fragment>

            <View style={styles.projectItem} key={`current status`}>
              <Text style={styles.projectName}>Current status</Text>
              <>
                <Picker
                  selectedValue={selectProjectRef.current?.status}
                  style={styles.picker}
                  onValueChange={(itemValue, itemIndex) => {
                    console.log(
                      "I am clicked",
                      itemIndex || "missed",
                      itemValue || "missed",
                      selectProjectRef.current?.id
                    );
                    handleProjectStatusChange(
                      itemValue,
                      selectProjectRef.current?.id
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
                  <Picker.Item label="Stopped" value="Stopped" key="Stopped" />
                </Picker>
              </>
            </View>

            <React.Fragment key={"Team Lead"}>
              <Text style={styles.projectName}>Team Lead</Text>
              {changeTeamLeadRef.current === false ? (
                <View style={styles.projectItem} key={`3`}>
                  <Text>{selectProjectRef.current?.teamLead}</Text>
                  <Feather
                    name="edit-3"
                    size={24}
                    color="black"
                    style={styles.projectPer}
                    onPress={() => {
                      setchangeTeamLead(!changeTeamLeadRef.current);
                    }}
                  />
                </View>
              ) : (
                <View style={styles.projectItem} key={`3`}>
                  <TextInput
                    placeholder="Enter new team lead email"
                    style={styles.projectName}
                    keyboardType={"email-address"}
                    autoFocus={true}
                    onChangeText={(text) => setnewTeamLead(text)}
                  />
                  <Feather
                    name="check"
                    size={24}
                    color="black"
                    style={styles.projectPer}
                    onPress={() => handleTeamLeadChange()}
                  />
                  <Entypo
                    name="cross"
                    size={24}
                    color="black"
                    style={styles.projectPer}
                    onPress={() => {
                      setchangeTeamLead(!changeTeamLeadRef.current);
                      setnewTeamLead("");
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
                    setaddTeamMember(!addTeamMemberRef.current);
                  }}
                />
              </View>

              {addTeamMemberRef.current === false ? (
                selectProjectRef.current?.members?.length ? (
                  selectProjectRef.current?.members?.map((user) => {
                    console.log(user);
                    return (
                      <>
                        <View style={styles.projectItem} key={`4`}>
                          <Text style={styles.projectName}>{user?.member}</Text>
                          <MaterialCommunityIcons
                            style={styles.projectPer}
                            name={"delete"}
                            size={24}
                            color="black"
                            onPress={() => {
                              deleteMember(user?.member);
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
                    placeholder="New member email (case Sensitive)"
                    style={styles.projectName}
                    keyboardType={"email-address"}
                    onChangeText={(text) => setnewTeamMember(text)}
                  />
                  <Feather
                    name="check"
                    size={24}
                    color="black"
                    style={styles.projectPer}
                    onPress={() => handleAddMember()}
                  />

                  <Entypo
                    name="cross"
                    size={24}
                    color="black"
                    style={styles.projectPer}
                    onPress={() => {
                      setaddTeamMember(!addTeamMemberRef.current);
                      setnewTeamMember("");
                    }}
                  />
                </View>
              )}
            </React.Fragment>

            <React.Fragment key={"Technologies"}>
              {technologiesRef.current?.length ? (
                <>
                  <Text style={styles.projectName}>Technologies</Text>
                  {technologiesRef.current?.map((user, idx) => {
                    return (
                      <React.Fragment>
                        <View
                          style={styles.projectItem}
                          key={`4_${user.name}_${user.id}`}
                        >
                          <TextInput
                            key={`tech_${user.name}_${user.id}`}
                            style={styles.projectName}
                            defaultValue={user.name}
                            onEndEditing={(tech) => {
                              console.log(tech?.nativeEvent?.text);
                              handleChangeTechInput(
                                user.id,
                                tech?.nativeEvent?.text
                              );
                            }}
                          />
                          {idx + 1 === technologiesRef.current.length ? (
                            <Feather
                              key={`plus_${idx}`}
                              name="plus"
                              size={24}
                              style={styles.projectPer}
                              color="black"
                              onPress={() => handleAddTechFields()}
                            />
                          ) : null}
                          <Feather
                            key={`minus_${idx}`}
                            name="minus"
                            size={24}
                            style={styles.projectPer}
                            color="black"
                            onPress={() => handleRemoveTechnology(user.id)}
                          />
                        </View>
                        {idx + 1 === technologiesRef.current.length ? (
                          <TouchableNativeFeedback
                            key={`Touch_${idx}`}
                            onPress={() => handleSubmitTech()}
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
                      onPress={() => handleAddTechFields()}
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

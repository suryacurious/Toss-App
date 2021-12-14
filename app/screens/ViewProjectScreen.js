import {Entypo, Feather, MaterialCommunityIcons} from "@expo/vector-icons";
import dayjs from "dayjs";
import React, {useEffect} from "react";
import {
    Picker,
    RefreshControl,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableNativeFeedback,
    View
} from "react-native";
import {Button} from "react-native-paper";
import useState from "react-usestateref";
import users from "../api/users";
import colors from "../config/colors";
import Email2Name from "../components/Email2Name";


function ViewProjectScreen({navigation}) {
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
        {id: Math.random(), name: ""},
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

    const deleteProject = async () => {
        setRefreshing(true);
        await users.deleteProject(selectProjectRef.current?.id);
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

    const handleSelect = (pid) => {
        const res = allProjectsRef.current.find((x) => x.id === pid);
        setselectProject(res);
        let techs = [];
        console.log("Technologies", selectProjectRef.current?.technologies);
        if (selectProjectRef.current?.technologies?.length) {
            selectProjectRef.current?.technologies?.forEach((t, idx) => {
                techs.push({id: idx + 1, name: t});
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
                {/*<View style={styles.projectItem}>*/}
                <Text style={styles.projectName}>Select a project to view</Text>
                {refreshingRef.current ? (
                    <Text> Loading ... </Text>
                ) : allProjectsRef.current ? (
                    <>
                        <Picker
                            selectedValue={selectProjectRef.current?.id}
                            style={styles.projectPicker}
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
                {/*</View>*/}
            </View>

            {selectProjectRef.current?.id ? (
                <>
                    <View
                        style={styles.projectContainer}
                        key={`${selectProjectRef.current?.name}`}
                    >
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
                                    <MaterialCommunityIcons
                                        style={styles.projectPer}
                                        name={"delete"}
                                        size={24}
                                        color="black"
                                        onPress={() => {
                                            console.log("Deleting ", selectProjectRef.current?.id);
                                            deleteProject();
                                        }}
                                    />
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

                        <View style={styles.currentStatus} key={`current status`}>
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
                                    <Picker.Item label="Stopped" value="Stopped" key="Stopped"/>
                                </Picker>
                            </>
                        </View>

                        <React.Fragment key={"Team Lead"}>
                            <Text style={[styles.projectItem, styles.caption]}>Team Lead</Text>
                            {changeTeamLeadRef.current === false ? (
                                <View style={styles.leader} key={`3`}>
                                    <Email2Name
                                        email={selectProjectRef.current?.teamLead}
                                    />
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
                            <View style={styles.teamMates} key={`4`}>
                                <Text style={styles.caption}>Team Members</Text>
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
                                                <View style={styles.teamMates} key={`4`}>
                                                    <Email2Name
                                                        style={styles.leader}
                                                        email={user?.member}
                                                    >
                                                        {
                                                            dayjs(user?.created).isValid &&
                                                            (
                                                                <Text style={styles.date}>
                                                                    {dayjs(user?.created).format("MMM D, YYYY")}
                                                                </Text>
                                                            )
                                                        }
                                                    </Email2Name>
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
                                            </>
                                        );
                                    })
                                ) : (
                                    <Text style={styles.noTechnologies}>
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
                                    <Text style={styles.caption}>Technologies</Text>
                                    {technologiesRef.current?.map((user, idx) => {
                                        return (
                                            <React.Fragment>
                                                <View
                                                    style={[styles.projectItem, styles.teamMates]}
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
                                    <View style={styles.teamMates} key={`4`}>
                                        <Text style={styles.caption}>Technologies</Text>
                                        <Feather
                                            key={`plus`}
                                            name="plus"
                                            size={24}
                                            style={styles.projectPer}
                                            color="black"
                                            onPress={() => handleAddTechFields()}
                                        />
                                    </View>
                                    <Text style={styles.noTechnologies}>No Technologies</Text>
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
    picker: {
        flex: 2,
        flexDirection: "row",
        minWidth: '50%',
        maxWidth: '50%',
        minHeight: 35,
        maxHeight: 35,
        marginRight: -10
    },
    projectPicker: {
        textAlign: "right"
    },
    projectContainer: {
        margin: 8,
        borderRadius: 15,
        overflow: "hidden",
    },
    projectItem: {
        flexDirection: "row",
        margin: 8,
    },
    teamMates: {
        flexDirection: "row",
        paddingTop: 10
    },
    projectName: {
        flex: 2,
        flexDirection: "row",
        paddingLeft: 10,
        maxWidth: 500,
    },
    currentStatus: {
        flex: 2,
        flexDirection: "row",
        padding: 5,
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
    date: {
        fontSize: 10,
        color: colors.grey,
        paddingLeft: 15,
    },
    technologies: {
        fontSize: 16,
        marginLeft: -5.5,
    },
    leader: {
        flexDirection: "row",
        margin: 8,
        fontSize: 13,
        paddingLeft: 8,
    },
    noMembers: {
        fontSize: 12,
        marginLeft: 18
    },
    caption: {
        marginLeft: 10,
        fontSize: 16,
        fontWeight: "bold",
        paddingTop: 10
    },
    noTechnologies: {
        marginLeft: 21,
        fontSize: 10,
        paddingTop: 10,
        color: colors.grey,
    }
});

export default ViewProjectScreen;
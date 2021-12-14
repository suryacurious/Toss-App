import {MaterialCommunityIcons, MaterialIcons} from "@expo/vector-icons";
import React, {useEffect} from "react";
import {Picker, RefreshControl, ScrollView, StyleSheet, Text, TextInput, View} from "react-native";
import {Button, Card} from "react-native-paper";
import useState from "react-usestateref";
import users from "../api/users";
import AppModel from "../components/Model";
import colors from "../config/colors";

function ProjectEquipmentsScreen({navigation}) {
    const [refreshing, setRefreshing, refreshingRef] = useState(false);
    const [reload, setReload, reloadRef] = useState(false);
    const [selectProject, setselectProject, selectProjectRef] = useState({});
    const [allProjects, setallProjects, allProjectsRef] = useState([]);
    const [allEquipments, setallEquipments, allEquipmentsRef] = useState([]);
    const [selectEquipment, setselectEquipment, selectEquipmentRef] = useState(
        {}
    );
    const [assignQuantity, setassignQuantity, assignQuantityRef] = useState(0);
    const [removeQuantity, setremoveQuantity, removeQuantityRef] = useState({
        id: "",
        value: 0,
        name: "",
        reason: "Not used",
    });
    const [showModel, setshowModel, showModelRef] = useState(false);

    const loadOnInit = async () => {
        try {
            setRefreshing(true);
            await getAllEquipments();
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
                await handleSelectProject(allProjectsRef.current[0]?.id);
            }
            if (selectProjectRef.current) {
                await handleSelectProject(selectProjectRef.current?.id);
            }
        }
    };

    const getAllEquipments = async () => {
        const op = await users.getEquipments();
        if (op?.status === 200) {
            setallEquipments(op?.data);
            if (allEquipmentsRef.current.length && !selectEquipmentRef.current) {
                await handleSelectEquipment(allEquipmentsRef.current[0]?.id);
            }
            if (selectEquipmentRef.current) {
                await handleSelectEquipment(selectEquipmentRef.current?.id);
            }
        }
    };

    const handleSelectProject = async (pid) => {
        const res = allProjectsRef.current.find((x) => x.id === pid);
        setselectProject(res);
        setRefreshing(false);
    };

    const handleSelectEquipment = async (pid) => {
        const res = allEquipmentsRef.current.find((x) => x.id === pid);
        setassignQuantity(res?.quantity);
        setselectEquipment(res);
        setRefreshing(false);
    };

    const handleAssignEquipment = async () => {
        console.log(
            assignQuantityRef.current,
            typeof Number(assignQuantityRef.current)
        );
        setRefreshing(true);
        await users.addEquipment(
            selectEquipmentRef?.current?.id,
            selectEquipmentRef?.current?.item_name,
            Number(assignQuantityRef.current),
            selectProjectRef.current?.id
        );
        await loadOnInit();
        setRefreshing(false);
    };

    const handleRemoveEquipment = async () => {
        console.log(
            removeQuantityRef.current,
            typeof Number(removeQuantityRef.current.value)
        );
        setRefreshing(true);
        await users.delEquipment(
            removeQuantityRef?.current?.id,
            removeQuantityRef?.current?.name,
            Number(removeQuantityRef.current.value),
            selectProjectRef.current?.id,
            removeQuantityRef?.current?.reason
        );
        await loadOnInit();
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
            {showModelRef.current ? (
                <AppModel onclose={() => setshowModel(false)}>
                    <View style={styles.nod} key={`E`}>
                        <View style={styles.projectItem} key={`Equip Quantity`}>
                            <Text style={styles.projectName}>Remove</Text>
                            <TextInput
                                key={`removeValue`}
                                style={{width: 10}}
                                defaultValue={removeQuantityRef.current?.value.toString()}
                                onEndEditing={(tech) => {
                                    setremoveQuantity({
                                        id: removeQuantityRef.current?.id,
                                        name: removeQuantityRef.current?.name,
                                        value: tech?.nativeEvent?.text,
                                        reason: removeQuantityRef.current?.reason,
                                    });
                                    console.log(removeQuantityRef.current);
                                }}
                            />
                            <Text style={styles.projectName}>
                                {`${selectEquipmentRef.current?.item_name} from`}
                            </Text>
                        </View>
                        <View style={styles.projectItem} key={`Equip Quantity 2`}>
                            <Text style={styles.projectName}>
                                {`${selectProjectRef.current?.name} as `}
                            </Text>
                            <TextInput
                                key={`reason`}
                                style={styles.projectName}
                                defaultValue={removeQuantityRef.current?.reason}
                                onEndEditing={(tech) => {
                                    setremoveQuantity({
                                        id: removeQuantityRef.current?.id,
                                        name: removeQuantityRef.current?.name,
                                        value: removeQuantityRef.current?.value,
                                        reason: tech?.nativeEvent?.text,
                                    });
                                    console.log(removeQuantityRef.current);
                                }}
                            />
                        </View>
                        <Button
                            onPress={() => {
                                setshowModel(false);
                                handleRemoveEquipment();
                            }}
                        >
                            Remove the equipments
                        </Button>
                    </View>
                </AppModel>
            ) : null}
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
                            onValueChange={(itemValue, itemIndex) => {
                                console.log("I am clicked", itemIndex, itemValue);
                                handleSelectProject(itemValue);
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
                        {/* TODO , Add delete project option */}
                        <React.Fragment key={"Project Name"}>
                            {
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
                                </View>
                            }
                        </React.Fragment>

                        <View style={styles.projectItem} key={`Select Equipment to Assign`}>
                            <Text style={styles.projectName}>Select Equipment to Assign</Text>
                            <>
                                {refreshingRef.current ? (
                                    <Text> Loading ... </Text>
                                ) : allEquipmentsRef.current ? (
                                    <>
                                        <Picker
                                            selectedValue={selectEquipmentRef.current?.id}
                                            style={styles.picker}
                                            onValueChange={(itemValue, itemIndex) => {
                                                console.log("I am clicked", itemIndex, itemValue);
                                                handleSelectEquipment(itemValue);
                                            }}
                                        >
                                            {allEquipmentsRef.current?.map((project, idx) => {
                                                return (
                                                    <Picker.Item
                                                        label={project.item_name}
                                                        value={project.id}
                                                        key={`${project.item_name}_${idx}`}
                                                    />
                                                );
                                            })}
                                        </Picker>
                                    </>
                                ) : (
                                    <Text> No Projects you have access for .. </Text>
                                )}
                            </>
                        </View>

                        <View style={styles.projectItem} key={`Equip Quantity`}>
                            <Text style={styles.projectName}>Assign</Text>
                            <TextInput
                                key={`assignValue`}
                                style={styles.projectName}
                                defaultValue={assignQuantityRef.current?.toString()}
                                onEndEditing={(tech) => {
                                    console.log(tech?.nativeEvent?.text);
                                    setassignQuantity(tech?.nativeEvent?.text);
                                }}
                            />
                            <Text style={styles.projectName}>
                                {`${selectEquipmentRef.current?.item_name} to ${selectProjectRef.current?.name}`}
                            </Text>
                            <MaterialIcons
                                name="assignment-turned-in"
                                size={24}
                                color="black"
                                onPress={() => handleAssignEquipment()}
                            />
                        </View>

                        <React.Fragment key="Equipments">
                            <Card style={styles.projectContainer2}>
                                <Card.Title title="Equipments Assigned"/>
                                {selectProjectRef.current ? (
                                    selectProjectRef.current?.equipments?.map((project, idx) => (
                                        <>
                                            <View
                                                style={styles.projectItem}
                                                key={`${project.item_name}_${idx} `}
                                            >
                                                <MaterialCommunityIcons
                                                    name={`alpha-${project.item_name
                                                        .charAt(0)
                                                        .toLowerCase()}-circle`}
                                                    size={24}
                                                    color="black"
                                                />
                                                <Text style={styles.projectName}>
                                                    {project.item_name}
                                                </Text>
                                                <Text
                                                    style={styles.projectPer}
                                                    onPress={() => {
                                                        setremoveQuantity({
                                                            id: project?.id,
                                                            name: project?.item_name,
                                                            value: project.quantity,
                                                            reason: "Not Used",
                                                        });
                                                        setshowModel(!showModelRef.current);
                                                    }}
                                                >{`${project?.quantity || 0}`}</Text>
                                            </View>
                                        </>
                                    ))
                                ) : (
                                    <Text>No Equipments Assigned !" </Text>
                                )}
                            </Card>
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
    picker: {flex: 1, flexDirection: "row", minWidth: 150, maxWidth: 150},
    projectContainer: {
        margin: 8,
        borderRadius: 15,
        overflow: "hidden",
        paddingBottom: 10,
    },
    nod: {
        resizeMode: "contain",
        padding: 0,
        marginBottom: 300,
    },
    projectContainer2: {
        margin: 8,
        marginTop: 10,
        borderRadius: 15,
        overflow: "hidden",
        paddingTop: 10,
        paddingBottom: 10,
    },
    projectItem: {
        flexDirection: "row",
        margin: 5,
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
        marginRight: 10,
        textAlign: "right",
        color: colors.black,
    },
    traitDesc: {
        color: colors.grey,
        marginLeft: 30,
        marginRight: 10,
    },
});

export default ProjectEquipmentsScreen;

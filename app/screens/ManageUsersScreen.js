import {Entypo, Feather, MaterialCommunityIcons} from "@expo/vector-icons";
import DateTimePicker from "@react-native-community/datetimepicker";
import dayjs from "dayjs";
import * as Clipboard from "expo-clipboard";
import React, {useEffect} from "react";
import {
    Image,
    Picker,
    RefreshControl,
    ScrollView,
    StyleSheet,
    Switch,
    Text,
    TextInput,
    ToastAndroid,
    View
} from "react-native";
import {Button, Card} from "react-native-paper";
import {Rating} from "react-native-ratings";
import useState from "react-usestateref";
import * as Yup from "yup";
import users from "../api/users";
import {ErrorMessage, Form, FormField, SubmitButton} from "../components/forms";
import AppModel from "../components/Model";
import colors from "../config/colors";

const validationSchema = Yup.object().shape({
    traitName: Yup.string().required().min(5).label("Name"),
    traitDesc: Yup.string().required().min(5).label("Description"),
});

function ManageUsersScreen({navigation}) {
    const [refreshing, setRefreshing, refreshingRef] = useState(false);
    const [reload, setReload, reloadRef] = useState(false);
    const [selectUser, setselectUser, selectUserRef] = useState({});
    const [allUsers, setallUsers, allUsersRef] = useState([]);
    const [changePassword, setchangePassword, changePasswordRef] =
        useState(false);
    const [newName, setnewName, newNameRef] = useState("");
    const [changeName, setchangeName, changeNameRef] = useState(false);
    const [newPassword, setnewPassword, newPasswordRef] = useState("");
    const [showCalender, setshowCalender, showCalenderRef] = useState(false);
    const [showQR, setShowQR, showQRRef] = useState(false);
    const [changingUser, setchangingUser, changingUserRef] = useState(false);
    const [qrUrl, setqrUrl, qrUrlRef] = useState("");
    const [qrSecret, setqrSecret, qrSecretRef] = useState("");
    const [errorMsg, seterrorMsg, errorMsgRef] = useState("");
    const [newTrait, setnewTrait, newTraitRef] = useState(1);

    const loadOnInit = async () => {
        try {
            setRefreshing(true);
            await getAllUsersData();
            setRefreshing(false);
        } catch (e) {
            console.log(e);
        }
    };

    const handleUserDataChange = async (key, value) => {
        setRefreshing(true);
        console.log("Value:: ", key, value);
        if (changingUserRef.current) {
            return;
        }
        if (key === "name") {
            await users.updateUser(
                JSON.stringify({
                    email: selectUserRef.current?.email,
                    name: value,
                    active: selectUserRef.current?.active,
                })
            );
            setnewName("");
            setchangeName(false);
        }
        if (key === "role") {
            await users.updateUser(
                JSON.stringify({
                    email: selectUserRef.current?.email,
                    role: value,
                    active: selectUserRef.current?.active,
                })
            );
        }
        if (key === "branch") {
            await users.updateUser(
                JSON.stringify({
                    email: selectUserRef.current?.email,
                    branch: value,
                    active: selectUserRef.current?.active,
                })
            );
        }
        if (key === "active") {
            await users.updateUser(
                JSON.stringify({
                    email: selectUserRef.current?.email,
                    active: value,
                })
            );
        }
        if (key === "expiryDate") {
            await users.updateUser(
                JSON.stringify({
                    email: selectUserRef.current?.email,
                    expiryDate: dayjs(value).format("YYYY-MM-DD HH:mm"),
                    active: selectUserRef.current?.active,
                })
            );
        }
        if (key === "mfa") {
            const x = await users.updateUser(
                JSON.stringify({
                    email: selectUserRef.current?.email,
                    mfa: value,
                    active: selectUserRef.current?.active,
                }),
                (notify = !value)
            );
            if (x?.status === 200 && value) {
                setShowQR(true);
                setqrSecret(x?.data?.message);
                setqrUrl(x?.data?.nextActions);
            }
        }
        if (key === "password") {
            await users.updateUser(
                JSON.stringify({
                    email: selectUserRef.current?.email,
                    password: value,
                    active: selectUserRef.current?.active,
                })
            );
            setchangePassword(false);
            setnewPassword("");
        }
        await getAllUsersData();
        setRefreshing(false);
    };

    const getAllUsersData = async () => {
        const op = await users.getAllUsers();
        // console.log("op data", op);
        if (op?.status === 200) {
            setallUsers(op?.data);
            if (allUsersRef.current.length && !selectUserRef.current) {
                await handleSelect(allUsersRef.current[0]?.email);
            }
            if (selectUserRef.current) {
                await handleSelect(selectUserRef.current?.email);
            }
        }
        setReload(!reloadRef.current);
    };

    const delTrait = async (traitName) => {
        setRefreshing(true);
        await users.delTrats(selectUserRef.current?.email, traitName);
        await getAllUsersData();
        setRefreshing(false);
    };

    const addTrait = async ({traitName, traitDesc}) => {
        console.log(traitName, traitDesc);
        setRefreshing(true);
        await users.setTrats(
            selectUserRef.current?.email,
            traitName,
            traitDesc,
            newTraitRef.current
        );
        await getAllUsersData();
        setRefreshing(false);
    };

    const handleSelect = async (pid) => {
        setchangingUser(true);
        const res = allUsersRef.current.find((x) => x.email === pid);
        console.log("selected", res?.email);
        setselectUser(res);
        setRefreshing(false);
        setchangingUser(false);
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
                <Text style={styles.projectName}>Select a user to view</Text>
                {refreshingRef.current ? (
                    <Text> Loading ... </Text>
                ) : allUsersRef.current ? (
                    <>
                        <Picker
                            selectedValue={selectUserRef.current?.email}
                            onValueChange={(itemValue, itemIndex) => {
                                console.log("I am clicked", itemIndex, itemValue);
                                handleSelect(itemValue);
                            }}
                        >
                            {allUsersRef.current?.map((project, idx) => {
                                return (
                                    <Picker.Item
                                        label={project.email}
                                        value={project.email}
                                        key={`${project.email}_${idx}`}
                                    />
                                );
                            })}
                        </Picker>
                    </>
                ) : (
                    <Text> No users you have access for .. </Text>
                )}
                {/*</View>*/}
            </View>

            {showQRRef.current ? (
                <AppModel
                    onclose={() => {
                        setShowQR(false);
                        setqrUrl("");
                        setqrSecret("");
                    }}
                >
                    <Text style={styles.head}>Pair with Device</Text>
                    <Text style={styles.msg}>
                        Download an authenticator(Microsoft or Google Authenticators) in
                        your mobile.
                    </Text>
                    <Text style={styles.warn}>
                        Keeping your secure key safe is a sole responsibility
                    </Text>
                    <View style={styles.projectItem}>
                        <Text style={styles.secret}>{qrSecretRef.current}</Text>

                        <TouchableOpacity
                            style={styles.projectPer}
                            onPress={() => {
                                Clipboard.setString(qrSecretRef.current);
                                ToastAndroid.show("Copied", ToastAndroid.SHORT);
                            }}
                        >
                            <Entypo
                                name="copy"
                                size={24}
                                color="black"
                                style={styles.copyIcon}
                            />
                        </TouchableOpacity>
                    </View>
                    <Image
                        style={styles.bill_image}
                        source={{
                            uri: qrUrlRef.current,
                        }}
                    />
                </AppModel>
            ) : null}

            {selectUserRef.current?.email && !changingUserRef.current ? (
                <>
                    <View
                        style={styles.projectContainer}
                        key={`${selectUserRef.current?.name}`}
                    >
                        {/* TODO , Add delete project option */}
                        <React.Fragment key={"User Name"}>
                            {changeNameRef.current === false ? (
                                <View style={styles.projectItem} key={`1`}>
                                    <MaterialCommunityIcons
                                        name={`alpha-${selectUserRef.current?.name[0]
                                            ?.toString()
                                            .toLowerCase()}-circle`}
                                        size={24}
                                        color="black"
                                    />

                                    <Text style={styles.projectName}>
                                        {selectUserRef.current?.name}
                                    </Text>
                                    <Feather
                                        name="edit-3"
                                        size={24}
                                        color="black"
                                        style={styles.projectPer}
                                        onPress={() => {
                                            setchangeName(!changeNameRef.current);
                                        }}
                                    />
                                </View>
                            ) : (
                                <View style={styles.projectItem} key={`1`}>
                                    <TextInput
                                        placeholder="Enter new profile name"
                                        style={styles.projectName}
                                        keyboardType={"default"}
                                        autoFocus={true}
                                        onChangeText={(text) => setnewName(text)}
                                        focusable={true}
                                    />
                                    <Feather
                                        name="check"
                                        size={24}
                                        color="black"
                                        style={styles.projectPer}
                                        onPress={() =>
                                            handleUserDataChange("name", newNameRef.current)
                                        }
                                    />
                                    <Entypo
                                        name="cross"
                                        size={24}
                                        color="black"
                                        style={styles.projectPer}
                                        onPress={() => {
                                            setchangeName(!changeNameRef.current);
                                        }}
                                    />
                                </View>
                            )}
                        </React.Fragment>

                        <React.Fragment key={"ChangePassword"}>
                            {changePasswordRef.current === false ? (
                                <View style={styles.projectItem} key={`1`}>
                                    <Text style={styles.projectName}>Change Password</Text>
                                    <Feather
                                        name="edit-3"
                                        size={24}
                                        color="black"
                                        style={styles.projectPer}
                                        onPress={() => {
                                            setchangePassword(!changePasswordRef.current);
                                            setnewPassword("");
                                        }}
                                    />
                                </View>
                            ) : (
                                <View style={styles.projectItem} key={`1`}>
                                    <TextInput
                                        placeholder="Enter new password"
                                        style={styles.projectName}
                                        keyboardType={"default"}
                                        autoFocus={true}
                                        onChangeText={(text) => setnewPassword(text)}
                                        focusable={true}
                                    />
                                    <Feather
                                        name="check"
                                        size={24}
                                        color="black"
                                        style={styles.projectPer}
                                        onPress={() =>
                                            handleUserDataChange("password", newPasswordRef.current)
                                        }
                                    />
                                    <Entypo
                                        name="cross"
                                        size={24}
                                        color="black"
                                        style={styles.projectPer}
                                        onPress={() => {
                                            setchangePassword(!changePasswordRef.current);
                                            setnewPassword("");
                                        }}
                                    />
                                </View>
                            )}
                        </React.Fragment>

                        <View style={styles.projectItem} key={"PunchIn"}>
                            <Text style={styles.projectName}>Last PunchIn</Text>
                            <Text style={styles.projectPer}>
                                {dayjs(selectUserRef.current?.punchin || "pp").isValid()
                                    ? dayjs(selectUserRef.current?.punchin || "pp").format(
                                        "MMM D, YYYY h:mm a"
                                    )
                                    : "Not Punched In"}
                            </Text>
                        </View>

                        <View style={styles.projectItem} key={"PunchOut"}>
                            <Text style={styles.projectName}>Last PunchOut</Text>
                            <Text style={styles.projectPer}>
                                {dayjs(selectUserRef.current?.punchout || "pp").isValid()
                                    ? dayjs(selectUserRef.current?.punchout || "pp").format(
                                        "MMM D, YYYY h:mm a"
                                    )
                                    : "Not Punched Out"}
                            </Text>
                        </View>

                        <View style={styles.projectContainer} key={"Active Status"}>
                            <View style={styles.projectItem} key={"Active"}>
                                <Text style={styles.projectName}>User Active</Text>
                                <Switch
                                    trackColor={{false: "#767577", true: "#81b0ff"}}
                                    thumbColor={
                                        selectUserRef.current?.active ? "#f5dd4b" : "#f4f3f4"
                                    }
                                    ios_backgroundColor="#3e3e3e"
                                    onValueChange={(value) => {
                                        console.log(value);
                                        handleUserDataChange("active", value);
                                    }}
                                    value={selectUserRef.current?.active}
                                />
                            </View>

                            {!selectUserRef.current?.active && (
                                <Text style={styles.traitDesc}>
                                    {selectUserRef.current?.blockReason}
                                </Text>
                            )}
                        </View>

                        <View style={styles.projectItem} key={"MFA"}>
                            <Text style={styles.projectName}>Two Step Verification</Text>
                            <Switch
                                trackColor={{false: "#767577", true: "#81b0ff"}}
                                thumbColor={selectUserRef.current?.mfa ? "#f5dd4b" : "#f4f3f4"}
                                ios_backgroundColor="#3e3e3e"
                                onValueChange={(value) => {
                                    console.log(value);
                                    handleUserDataChange("mfa", value);
                                }}
                                value={selectUserRef.current?.mfa}
                            />
                        </View>

                        <View style={styles.projectItem} key={`current Access`}>
                            <Text style={styles.projectName}>Current Access</Text>
                            <>
                                <Picker
                                    selectedValue={selectUserRef.current?.role}
                                    style={styles.picker}
                                    onValueChange={(itemValue, itemIndex) => {
                                        handleUserDataChange("role", itemValue);
                                    }}
                                >
                                    <Picker.Item label="Student" value="student" key="Student"/>
                                    <Picker.Item label="Orger" value="orger" key="Orger"/>
                                    <Picker.Item
                                        label="Lead Orger"
                                        value="lead_orger"
                                        key="Lead Orger"
                                    />
                                    <Picker.Item label="Manager" value="manager" key="Manager"/>
                                </Picker>
                            </>
                        </View>

                        <View style={styles.projectItem} key={`User Branch`}>
                            <Text style={styles.projectName}>User Branch</Text>
                            <>
                                <Picker
                                    selectedValue={selectUserRef.current?.branch}
                                    style={styles.picker}
                                    onValueChange={(itemValue, itemIndex) => {
                                        handleUserDataChange("branch", itemValue);
                                    }}
                                >
                                    <Picker.Item label="CSE" value="CSE" key="CSE"/>
                                    <Picker.Item label="IT" value="IT" key="IT"/>
                                    <Picker.Item label="ECE" value="ECE" key="ECE"/>
                                    <Picker.Item label="EEE" value="EEE" key="EEE"/>
                                    <Picker.Item label="CIVIL" value="CIVIL" key="CIVIL"/>
                                    <Picker.Item label="MECH" value="MECH" key="MECH"/>
                                </Picker>
                            </>
                        </View>

                        <View style={styles.projectContainer} key={"Creation Dates"}>
                            <View style={styles.projectItem} key={"Active"}>
                                <Text style={styles.projectName}>Creation Date</Text>
                                <Text style={styles.projectPer}>
                                    {dayjs(selectUserRef.current?.creationDate || "pp").format(
                                        "MMM D, YYYY h:mm a"
                                    )}
                                </Text>
                            </View>
                        </View>

                        <View style={styles.projectItem} key={"Active"}>
                            <Text style={styles.projectName}>Expiration Date</Text>
                            <Button
                                onPress={() => {
                                    console.log(
                                        "pressed",
                                        new Date(dayjs(selectUserRef.current?.expiryDate)),
                                        typeof new Date(dayjs(selectUserRef.current?.expiryDate)),
                                        new Date(dayjs()),
                                        typeof new Date(dayjs())
                                    );
                                    setshowCalender(true);
                                }}
                            >
                                {dayjs(selectUserRef.current?.expiryDate || "pp").format(
                                    "MMM D, YYYY"
                                )}
                            </Button>
                        </View>
                        {showCalenderRef.current && (
                            <DateTimePicker
                                testID="dateTimePicker"
                                value={new Date(dayjs(selectUserRef.current?.expiryDate))}
                                minimumDate={
                                    new Date(dayjs(selectUserRef.current?.creationDate))
                                }
                                mode={"date"}
                                is24Hour={true}
                                display="default"
                                onChange={(event, selectedDate) => {
                                    setshowCalender(false);
                                    if (selectedDate) {
                                        handleUserDataChange("expiryDate", selectedDate);
                                    }
                                }}
                            />
                        )}

                        <React.Fragment key="Traits">
                            <Card style={styles.projectContainer}>
                                <Card.Title title="Traits"/>
                                {selectUserRef.current?.ratings?.length ? (
                                    selectUserRef.current?.ratings?.map((rating, idx) => (
                                        <React.Fragment key={`${rating.trait}_${idx}`}>
                                            <View style={styles.projectItem}>
                                                <MaterialCommunityIcons
                                                    name="professional-hexagon"
                                                    size={24}
                                                    color="black"
                                                />
                                                <Text style={styles.projectName}>{rating.trait}</Text>
                                                <MaterialCommunityIcons
                                                    name="delete"
                                                    size={24}
                                                    color="black"
                                                    onPress={() => {
                                                        console.log("Pressed");
                                                        delTrait(rating.trait);
                                                    }}
                                                />
                                            </View>
                                            <Rating
                                                ratingCount={5}
                                                startingValue={rating.level}
                                                imageSize={20}
                                                readonly
                                            />
                                            <Text style={styles.traitDesc}>{rating.rater}</Text>
                                            <Text style={styles.traitDesc}>{rating.desc}</Text>
                                        </React.Fragment>
                                    ))
                                ) : (
                                    <Text>No Traits data !" </Text>
                                )}
                            </Card>
                        </React.Fragment>

                        <React.Fragment key="Add Traits">
                            <Form
                                initialValues={{traitDesc: "", traitName: ""}}
                                onSubmit={addTrait}
                                validationSchema={validationSchema}
                            >
                                <Text style={styles.notice}>Add Trait</Text>

                                <ErrorMessage
                                    error={errorMsgRef.current}
                                    visible={errorMsgRef.current.length}
                                />
                                <FormField
                                    autoCapitalize="none"
                                    autoCorrect={false}
                                    icon="rename-box"
                                    label="Title"
                                    name="traitName"
                                    placeholder="Title"
                                    textContentType="name"
                                />
                                <FormField
                                    autoCapitalize="none"
                                    autoCorrect={false}
                                    label="Description"
                                    icon="email"
                                    name="traitDesc"
                                    placeholder="Description"
                                    textContentType="name"
                                />

                                <Rating
                                    ratingCount={5}
                                    startingValue={newTraitRef.current}
                                    imageSize={40}
                                    onFinishRating={(value) => {
                                        setnewTrait(value);
                                    }}
                                />

                                <SubmitButton
                                    title="Protect Password"
                                    disabled={refreshingRef.current}
                                />
                            </Form>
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
    picker: {flex: 1, flexDirection: "row", minWidth: 180, maxWidth: 180},
    projectContainer: {
        margin: 8,
        borderRadius: 15,
        overflow: "hidden",
        paddingBottom: 10,
    },
    bill_image: {
        height: 300,
        width: 250,
        resizeMode: "contain",
    },
    head: {
        fontWeight: "bold",
        padding: 3,
    },
    msg: {
        padding: 3,
    },
    warn: {
        padding: 3,
        color: colors.danger,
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

export default ManageUsersScreen;

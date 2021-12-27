import {MaterialCommunityIcons} from "@expo/vector-icons";
import dayjs from "dayjs";
import firebase from 'firebase';
import React, {useEffect} from "react";
import {Alert, Linking, RefreshControl, ScrollView, StyleSheet, Text, ToastAndroid, View,} from "react-native";
import {Card} from "react-native-paper";
import {Rating} from "react-native-ratings";
import {Grid, LineChart, XAxis} from "react-native-svg-charts";
import users from "../api/users";
import usersApi from "../api/users";
import Screen from "../components/Screen";
import colors from "../config/colors";
import useNotifications from "../hooks/useNotifications";
import * as Location from 'expo-location';
import useState from "react-usestateref";

function DashboardScreen({navigation}) {
    const [refreshing, setRefreshing] = React.useState(true);
    const [reload, setReload] = React.useState(false);
    const [userDetails, setUserDetails] = React.useState({});
    const [tasksN, settasksN] = React.useState([]);
    const [tasksPerc, settasksPerc] = React.useState([]);
    const [myProjects, setmyProjects] = React.useState([]);

    const [location, setLocation] = React.useState(null);
    const [prompted, setPrompted, promptedRef] = useState(false);
    const [errorMsg, setErrorMsg] = React.useState(null);


    // console.log("Load On INit", refreshing, userDetails, myProjects);

    function distance(lat2, lon2, unit) {
        const lat1 = 16.5777;
        const lon1 = 80.8743;

        console.log("recieved", lat2, lon2);

        if ((lat1 === lat2) && (lon1 === lon2)) {
            return 0;
        } else {
            const radlat1 = Math.PI * lat1 / 180;
            const radlat2 = Math.PI * lat2 / 180;
            const theta = lon1 - lon2;
            const radtheta = Math.PI * theta / 180;
            let dist = Math.sin(radlat1) * Math.sin(radlat2) +
                Math.cos(radlat1) * Math.cos(radlat2) * Math.cos(radtheta);
            if (dist > 1) {
                dist = 1;
            }
            dist = Math.acos(dist);
            dist = dist * 180 / Math.PI;
            dist = dist * 60 * 1.1515;
            if (unit === "K") {
                dist = dist * 1.609344;
            }
            if (unit === "N") {
                dist = dist * 0.8684;
            }
            return dist;
        }
    }


    const promptLocationForce = async (initial = false) => {
        Alert.alert(
            "Location Access Required",
            "TOSS collects location data to enable Punch feature," +
            " even when the app is closed or not in use.",
            initial === false ? [
                {
                    text: 'Open Settings', onPress: async () => {
                        await Linking.openSettings();
                    }
                },
                {text: "Deny", onPress: () => console.log('Denied Loc. Permission')}
            ] : [
                {
                    text: 'OK', onPress: async () => {
                        console.log('Prompted User');
                        setPrompted(true);
                        await getLocation();
                    }
                },
            ],
            {cancelable: false}
        );
    };

    const getLocation = async () => {
        console.log("promptedRef.current", promptedRef.current);
        try {
            if (promptedRef.current === true) {
                let fst = await Location.requestForegroundPermissionsAsync();
                console.log(fst);
                let location = await Location.getCurrentPositionAsync({})
                    .catch(async (e) => {
                        await promptLocationForce();
                    });

                if (fst?.status !== 'granted') {
                    setErrorMsg('Permission to access location was denied');
                    await promptLocationForce();
                    return;
                }

                if (location?.coords?.latitude?.toString()?.length > 0 &&
                    location?.coords?.longitude.toString()?.length > 0) {
                    setLocation(location);
                    setErrorMsg(null);
                }
            } else {
                await promptLocationForce(true);
            }

            console.log("location", location);
        } catch (e) {
            console.error(e);
            await Location.getCurrentPositionAsync({});
        }
    };

    const userData = async () => {
        await users.status();
        const result = await usersApi.myData();
        setUserDetails(result.data);
        setRefreshing(false);
    };

    const getMyProjects = async () => {
        await users.status();
        const tasks = [];
        const tasksPer = [];
        const projects = await usersApi.myProjects();
        projects?.data?.forEach((project) => {
            project?.progress?.forEach((item) => {
                tasks.push(item.taskname);
                tasksPer.push(item.percentage);
            });
        });

        setmyProjects(projects?.data);
        settasksN(tasks);
        settasksPerc(tasksPer);
    };

    const addPunchIn = async () => {
        let text = 'Waiting..';
        if (errorMsg) {
            text = errorMsg;
            await getLocation();
            return;
        } else if (location) {
            text = JSON.parse(JSON.stringify(location));
        }
        console.log(text);
        let area = distance(text?.coords?.latitude, text?.coords?.longitude, "K");
        console.log("area", area);
        if (area > 0 && area <= 2) {
            setRefreshing(true);
            ToastAndroid.show(`Punching In from ${text?.coords?.latitude} , ${text?.coords?.longitude}`, ToastAndroid.LONG);
            await usersApi.punchIn();
            setRefreshing(false);
            setReload(!reload);
        } else {
            ToastAndroid.show(`Your location ${text?.coords?.latitude} , ${text?.coords?.longitude} is not at URIIC 🧑🏿‍💻`, ToastAndroid.LONG);
        }
    };

    const addPunchOut = async () => {
        let text = 'Waiting..';
        if (errorMsg) {
            text = errorMsg;
            await getLocation();
            return;
        } else if (location) {
            text = JSON.parse(JSON.stringify(location));
        }
        console.log(text);
        let area = distance(text?.coords?.latitude, text?.coords?.longitude, "K");
        console.log("area", area);
        if (area > 0 && area <= 2) {
            setRefreshing(true);
            ToastAndroid.show(`Punching Out from ${text?.coords?.latitude} , ${text?.coords?.longitude}`, ToastAndroid.LONG);
            await usersApi.punchOut();
            setRefreshing(false);
            setReload(!reload);
        } else {
            ToastAndroid.show(`Your location ${text?.coords?.latitude} , ${text?.coords?.longitude} is not at URIIC 🧑🏿‍💻`, ToastAndroid.LONG);
        }
    };

    const onRefresh = React.useCallback(async () => {
        setRefreshing(true);
        await getMyProjects();
        await userData();
        setTimeout(() => {
            setRefreshing(false);
        }, 1000);
    });

    useEffect(() => {
        getMyProjects();
        userData();
        getLocation();
    }, [reload, prompted]);

    useNotifications();

    return (
        <ScrollView
            key="root"
            style={styles.container}
            refreshControl={
                <RefreshControl refreshing={refreshing} onRefresh={onRefresh}/>
            }
        >
            <View key="items">
                <React.Fragment key="main">
                    <React.Fragment key="Punch">
                        <Screen style={styles.screen}>
                            <View style={styles.punchContainer}>
                                <Card style={styles.punchIn} onPress={addPunchIn}>
                                    <Card.Title
                                        title="Punch In"
                                        subtitle={
                                            refreshing
                                                ? "Loading..."
                                                : typeof userDetails?.punchin === "string" ||
                                                typeof userDetails?.punchin === "object"
                                                ? dayjs(userDetails?.punchin || "Load").isValid()
                                                    ? dayjs(userDetails?.punchin || "Load").format(
                                                        "MMM D, YYYY h:mm a"
                                                    )
                                                    : "No record today"
                                                : "No record today"
                                        }
                                    />
                                </Card>
                                <View style={{flex: 0.2}}/>
                                <Card style={styles.punchOut} onPress={addPunchOut}>
                                    <Card.Title
                                        title="Punch Out"
                                        subtitle={
                                            refreshing
                                                ? "Loading..."
                                                : typeof userDetails?.punchout === "string" ||
                                                typeof userDetails?.punchout === "object"
                                                ? dayjs(userDetails?.punchout || "Load").isValid()
                                                    ? dayjs(userDetails?.punchout || "Load").format(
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
                            <Card.Title title="Projects Involved"/>
                            {refreshing ? (
                                <Text style={styles.projectName}>{"Loading ..."}</Text>
                            ) : myProjects ? (
                                myProjects?.map((project, idx) => (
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
                                            project?.total_progress.slice(-1)[0]?.percentage || 0
                                        } %`}</Text>
                                    </View>
                                ))
                            ) : (
                                <Text>No Projects data !" </Text>
                            )}
                        </Card>
                    </React.Fragment>

                    {
                        userDetails?.ratings?.length ?
                            (<React.Fragment key="Traits">
                                    <Card style={styles.projectContainer}>
                                        <Card.Title title="Traits"/>
                                        {
                                            refreshing ? (
                                                    <Text style={styles.projectName}>{"Loading..."}</Text>
                                                ) :
                                                userDetails?.ratings && userDetails?.ratings?.length ? (
                                                    userDetails?.ratings?.map((rating, idx) => (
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
                                                    ))) : (
                                                    <Text style={styles.projectName}>No Traits data!</Text>
                                                )
                                        }
                                    </Card>
                                </React.Fragment>
                            ) : null
                    }


                    <React.Fragment key="Tasks Progress">
                        <Card style={styles.projectContainer}>
                            <Card.Title title="Tasks Progress" style={styles.graphHead}/>
                            {refreshing ? (
                                <Text style={styles.projectName}>{"Loading..."}</Text>
                            ) : tasksPerc ? (
                                <View style={{height: 200, padding: 20}}>
                                    <LineChart
                                        style={{flex: 1}}
                                        data={tasksPerc}
                                        gridMin={0}
                                        contentInset={{top: 10, bottom: 10}}
                                        svg={{stroke: "rgb(134, 65, 244)"}}
                                    >
                                        <Grid/>
                                    </LineChart>
                                    <XAxis
                                        style={{marginHorizontal: -10}}
                                        data={tasksPerc}
                                        formatLabel={(value, index) => tasksN[index]}
                                        contentInset={{left: 10, right: 10}}
                                        svg={{fontSize: 4, fill: "black"}}
                                    />
                                </View>
                            ) : (
                                <Text>No tasks progress data !" </Text>
                            )}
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
export default DashboardScreen;

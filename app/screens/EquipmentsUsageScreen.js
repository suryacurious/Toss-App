import {FontAwesome5} from "@expo/vector-icons";
import dayjs from "dayjs";
import React, {useEffect} from "react";
import {Image, ScrollView, StyleSheet, View} from "react-native";
import {Card} from "react-native-paper";
import useState from "react-usestateref";
import usersApi from "../api/users";
import ActivityIndicator from "../components/ActivityIndicator";
import AppModel from "../components/Model";
import Screen from "../components/Screen";
import colors from "../config/colors";
import Email2Name from "../components/Email2Name";

function EquipmentsUsageScreen(props) {
    const [progress, setProgress, progressRef] = useState(100);
    const [refreshing, setRefreshing, refreshingRef] = useState(false);
    const [equipments, setequipments, equipmentsRef] = useState({});
    const [reload, setreload, reloadRef] = useState(false);
    const [showModel, setshowModel, showModelRef] = useState(false);
    const [imageUrl, setimageUrl, imageUrlRef] = useState("");

    const loadOnInit = async () => {
        try {
            setRefreshing(true);
            const res = await usersApi.getEquipmentsUsage();
            setequipments(res?.data);
            setRefreshing(false);
        } catch (e) {
            console.log(e);
        }
    };

    useEffect(() => {
        loadOnInit();
    }, [reload]);

    return (
        <ScrollView>
            {showModelRef.current ? (
                <AppModel onclose={() => setshowModel(false)}>
                    <Image
                        style={styles.bill_image}
                        source={{
                            uri: imageUrlRef.current,
                        }}
                    />
                </AppModel>
            ) : null}

            <Screen style={styles.container}>
                <ActivityIndicator visible={refreshingRef.current || progress === 0}/>

                <React.Fragment key="Testimonials">
                    {refreshingRef.current === false ? (
                        equipmentsRef.current?.length ? (
                            equipmentsRef.current.map((project, idx) => {
                                return (
                                    <Card style={styles.projectContainer} key={`root_r_${idx}`}>
                                        <View style={styles.projectItem} key={`root_1_${idx}`}>
                                            <FontAwesome5
                                                name="record-vinyl"
                                                size={24}
                                                color="black"
                                            />
                                            {/*<Text style={styles.puser}>*/}
                                            {/*  {`${project?.quantity} ${project?.item}`}{" "}*/}
                                            {/*  {project?.quantity > 1 ? "are " : "is "}*/}
                                            {/*  {`assigned to project ${project?.projectid} by ${*/}
                                            {/*    project?.assignedBy*/}
                                            {/*  } on ${dayjs(project?.recordTime).format(*/}
                                            {/*    "MMM D, YYYY h:mm a"*/}
                                            {/*  )}`}*/}
                                            {/*</Text>*/}

                                            <Email2Name
                                                style={styles.puser}
                                                preText={
                                                    `${project?.quantity} ${project?.item} ${project?.quantity > 1 ? "are " : "is "} assigned to project ${project?.projectid} by`}
                                                email={project?.assignedBy}
                                                postText={`on ${dayjs(project?.recordTime).format("MMM D, YYYY h:mm a")}`}
                                            />

                                        </View>
                                    </Card>
                                );
                            })
                        ) : (
                            <Text style={styles.npu}>No equipments used ! </Text>
                        )
                    ) : (
                        <Text style={styles.npu}>Loading... </Text>
                    )}
                </React.Fragment>
            </Screen>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        padding: 10,
    },
    npu: {
        marginLeft: 20,
        color: colors.grey,
    },
    bill_image: {
        height: 400,
        width: 250,
        resizeMode: "contain",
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
        marginLeft: 8,
        marginRight: 10,
        paddingBottom: 3,
    },
    projectItem: {
        flexDirection: "row",
        marginLeft: 1,
        padding: 5,
    },
    puser: {
        flex: 1,
        flexDirection: "row",
        paddingLeft: 8,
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
    logo: {
        alignSelf: "center",
        marginTop: 100,
        marginBottom: 20,
    },
    tradeMark: {
        color: colors.black,
        fontWeight: "bold",
        flex: 1,
        flexDirection: "row",
    },
    notice: {
        flexDirection: "row",
        paddingHorizontal: 10,
        color: colors.black,
        textAlign: "justify",
    },
    captionItem: {
        paddingHorizontal: 10,
        flexDirection: "row",
    },
});

export default EquipmentsUsageScreen;

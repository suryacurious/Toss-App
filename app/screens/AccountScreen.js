import Constants from "expo-constants";
import React, {useEffect} from "react";
import {
    Linking, RefreshControl, ScrollView,
    StyleSheet
} from "react-native";
import {Card, List} from "react-native-paper";
import useState from "react-usestateref";
import users from "../api/users";
import useAuth from "../auth/useAuth";
import AccordionList from "../components/AccordionList";
import {ListItem} from "../components/lists";
import Screen from "../components/Screen";
import colors from "../config/colors";

const menuItems = [
    {
        title: "Microsoft Teams",
        desc: "Support for special users to remote reset and protect passsword",
        icon: {
            name: "microsoft-teams",
        },
        contents: [
            {
                name: "Reset Password",
                icon: {
                    name: "lock-reset",
                },
                action: "TeamsResetPassword",
                preCheck: "/support/",
                navigate: true,
            },
            {
                name: "Protect Password",
                icon: {
                    name: "safe",
                },
                action: "TeamsProtectPassword",
                preCheck: "/support/super",
                navigate: true,
            },
        ],
        open: true,
    },
    {
        title: "Projects",
        desc: "Handle all your project related tasls here",
        icon: {
            name: "flask",
            backgroundColor: colors.secondary,
        },
        contents: [
            {
                name: "Create Project",
                icon: {
                    name: "flask-empty-plus",
                },
                action: "CreateProject",
                preCheck: "/project/",
                navigate: true,
            },
            {
                name: "View Project",
                icon: {
                    name: "flask",
                },
                action: "ViewProject",
                preCheck: "/project/",
                navigate: true,
            },
            {
                name: "Add Progress",
                icon: {
                    name: "progress-clock",
                },
                action: "AddProgress",
                preCheck: "/project/",
                navigate: true,
            },
        ],
    },
    {
        title: "Testimonials",
        desc: "Share your opinions here",
        icon: {
            name: "ab-testing",
            backgroundColor: colors.secondary,
        },
        contents: [],
        action: "Testimonials",
        navigate: true,
    },
    {
        title: "Orger's Zone",
        desc: "Dedicated place for all org actions",
        icon: {
            name: "fencing",
        },
        contents: [
            {
                name: "Download Attendence",
                icon: {
                    name: "cloud-download",
                },
                action: "DownloadAttendance",
                preCheck: "/inventory/",
                navigate: true,
            },
            {
                name: "Manage Funds",
                icon: {
                    name: "sack",
                },
                action: "ManageFunds",
                preCheck: "/purchase/",
                navigate: true,
            },
            {
                title: "Purchases",
                desc: "Make a track of all the expenses happening here",
                nested: true,
                icon: {
                    name: "cart",
                    backgroundColor: colors.secondary,
                },
                contents: [
                    {
                        name: "Add Purchase",
                        icon: {
                            name: "cart-arrow-down",
                        },
                        action: "AddPurchase",
                        navigate: true,
                        preCheck: "/purchase/",
                    },
                    {
                        name: "View Purchase",
                        icon: {
                            name: "cart-outline",
                        },
                        action: "ViewPurchase",
                        preCheck: "/purchase/",
                        navigate: true,
                    },
                ],
            },
            {
                title: "Inventory",
                desc: "Manage the equipments repository here",
                nested: true,
                icon: {
                    name: "store",
                    backgroundColor: colors.secondary,
                },
                contents: [
                    {
                        name: "View Equipments",
                        icon: {
                            name: "hammer-screwdriver",
                        },
                        action: "ViewEquipments",
                        preCheck: "/inventory/",
                        navigate: true,
                    },
                    {
                        name: "Equipments Usage",
                        icon: {
                            name: "hammer-screwdriver",
                        },
                        action: "EquipmentsUsage",
                        preCheck: "/purchase/",
                        navigate: true,
                    },
                    {
                        name: "Manage Equipments",
                        icon: {
                            name: "hammer-screwdriver",
                        },
                        action: "ManageEquipments",
                        preCheck: "/inventory/",
                        navigate: true,
                    },
                    {
                        name: "Returned Equipments",
                        icon: {
                            name: "hammer-screwdriver",
                        },
                        action: "EquipmentsReturns",
                        preCheck: "/purchase/",
                        navigate: true,
                    },
                ],
            },
        ],
    },
    {
        title: "Admin Panel",
        desc: "Admin zone to access internal settings",
        icon: {
            name: "controller-classic",
        },
        contents: [
            {
                name: "Manage Users",
                icon: {
                    name: "account-multiple",
                },
                action: "ManageUsers",
                preCheck: "/inventory/",
                navigate: true,
            },
            {
                name: "Control Panel",
                icon: {
                    name: "microsoft-xbox-controller",
                },
                action: "ControlPanel",
                preCheck: "/inventory/",
                navigate: true,
            },
            // {
            //   name: "Bulk User Upload",
            //   icon: {
            //     name: "upload-multiple",
            //   },
            //   action: () => console.log("Pressed"),
            //   navigate: false,
            // },
        ],
    },
];

function AccountScreen({navigation}) {
    const [refreshing, setRefreshing, refreshingRef] = useState(false);
    const [userDetails, setUserDetails, userDetailsRef] = useState({});
    const {logOut} = useAuth();

    const loadOnInit = async () => {
        try {
            setRefreshing(true);
            const res = await users.myData();
            setUserDetails(res?.data);
            setRefreshing(false);
        } catch (e) {
            console.log(e);
        }
    };

    useEffect(() => {
        console.log("Manifest", Constants.manifest);
        loadOnInit();
    }, []);

    return (
        <Screen style={[styles.screen]}>
            {/* <ActivityIndicator visible={refreshingRef.current} /> */}
            <Card style={styles.user}>
                <ListItem
                    title={
                        refreshingRef.current ? "Loading.." : userDetailsRef.current?.name
                    }
                    subTitle={
                        refreshingRef.current ? "Loading.." : userDetailsRef.current?.email
                    }
                    smallTitle={
                        refreshingRef.current
                            ? "Loading.."
                            : `${userDetailsRef.current?.role}@URIIC - ${Constants.manifest.releaseChannel?.toUpperCase()} (${Constants.manifest.version})`
                    }
                    image={
                        refreshingRef.current
                            ? "Loading.."
                            : {uri: userDetailsRef.current?.profilePic}
                    }
                    onPress={() => {
                        navigation.navigate(`MyProfile`, {
                            initial: false,
                        });
                    }}
                />
            </Card>
            <ScrollView
                style={styles.container}
                refreshControl={
                    <RefreshControl
                        refreshing={refreshing}
                        onRefresh={() => loadOnInit()}
                    />
                }
            >
                <AccordionList menuItems={menuItems} navigation={navigation}/>
                <List.Item
                    title="Report"
                    style={{paddingLeft: 20}}
                    left={(props) => <List.Icon {...props} icon={"alert"}/>}
                    onPress={() =>
                        Linking.openURL(
                            `mailto:suryacurious@gmail.com?subject=Report on App ${Constants.manifest.version} -- ${Constants.manifest.releaseChannel?.toUpperCase()}`
                        )
                    }
                />
                <List.Item
                    title="Log Out"
                    style={{paddingLeft: 20}}
                    left={(props) => <List.Icon {...props} icon={"logout"}/>}
                    onPress={logOut}
                />
            </ScrollView>
        </Screen>
    );
}

const styles = StyleSheet.create({
    screen: {
        backgroundColor: colors.light,
        paddingTop: 5,
    },
    container: {
        backgroundColor: colors.light,
    },
    user: {
        backgroundColor: colors.light,
        flexDirection: "row",
        shadowColor: "#470000",
        overflow: "hidden",
        shadowOffset: {
            width: 0,
            height: 5,
        },
        shadowOpacity: 0.25,
        shadowRadius: 4.84,
        borderRadius: 25,
        elevation: 6,
    },
});

export default AccountScreen;

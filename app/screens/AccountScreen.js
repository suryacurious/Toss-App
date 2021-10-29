import React, { useContext, useEffect } from "react";
import useState from "react-usestateref";
import { StyleSheet, View, FlatList, ScrollView, Linking } from "react-native";
import { Feather } from "@expo/vector-icons";
import { List } from "react-native-paper";

import { ListItem, ListItemSeparator } from "../components/lists";
import colors from "../config/colors";
import Icon from "../components/Icon";
import routes from "../navigation/routes";
import Screen from "../components/Screen";
import { Card } from "react-native-paper";
import AuthContext from "../auth/context";
import storage from "../auth/storage";
import users from "../api/users";
import useApi from "../hooks/useApi";
import useAuth from "../auth/useAuth";
import ActivityIndicator from "../components/ActivityIndicator";
import OfflineNotice from "../components/OfflineNotice";
import AccordionList from "../components/AccordionList";
import defaultStyles from "../config/styles";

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

function AccountScreen({ navigation }) {
  const [refreshing, setRefreshing, refreshingRef] = useState(false);
  const [userDetails, setUserDetails, userDetailsRef] = useState({});
  const { logOut } = useAuth();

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
              : `${userDetailsRef.current?.role}@URIIC`
          }
          image={
            refreshingRef.current
              ? "Loading.."
              : { uri: userDetailsRef.current?.profilePic }
          }
        />
      </Card>
      <ScrollView style={styles.container}>
        <AccordionList menuItems={menuItems} navigation={navigation} />
        <List.Item
          title="Report"
          style={{ paddingLeft: 20 }}
          left={(props) => <List.Icon {...props} icon={"alert"} />}
          onPress={() =>
            Linking.openURL(
              "mailto:suryacurious@gmail.com?subject=Report on App"
            )
          }
        />
        <List.Item
          title="Log Out"
          style={{ paddingLeft: 20 }}
          left={(props) => <List.Icon {...props} icon={"logout"} />}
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

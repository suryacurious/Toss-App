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
  Switch,
  TouchableNativeFeedback,
} from "react-native";
import DateTimePicker from "@react-native-community/datetimepicker";
import * as Yup from "yup";
import { ListItem, ListItemSeparator } from "../components/lists";
import {
  MaterialCommunityIcons,
  EvilIcons,
  AntDesign,
  Feather,
  Entypo,
} from "@expo/vector-icons";
import { Avatar, Card, IconButton } from "react-native-paper";
import { Rating, AirbnbRating } from "react-native-ratings";
import authApi from "../api/auth";
import Screen from "../components/Screen";
import users from "../api/users";
import CheckBox from "@react-native-community/checkbox";

const validationSchema = Yup.object().shape({
  traitName: Yup.string().required().min(5).label("Name"),
  traitDesc: Yup.string().required().min(5).label("Description"),
});

function ControlPanelScreen({ navigation }) {
  const [refreshing, setRefreshing, refreshingRef] = useState(false);
  const [params, setparams, paramsRef] = useState(false);
  const [changeExpiry, setchangeExpiry, changeExpiryRef] = useState(false);
  const [newExpiry, setnewExpiry, newExpiryRef] = useState("");
  const [changeSupportLink, setchangeSupportLink, changeSupportLinkRef] =
    useState(false);
  const [newSupportLink, setnewSupportLink, newSupportLinkRef] = useState("");

  const [delStudentRole, setdelStudentRole, delStudentRoleRef] =
    useState(false);
  const [delOrgerRole, setdelOrgerRole, delOrgerRoleRef] = useState(false);
  const [delLeadOrgerRole, setdelLeadOrgerRole, delLeadOrgerRoleRef] =
    useState(false);
  const [delManagerRole, setdelManagerRole, delManagerRoleRef] =
    useState(false);

  const loadOnInit = async () => {
    try {
      setRefreshing(true);
      const op = await users.getParams();
      setparams(op?.data);
      const delRoles = op?.data?.deleteAccountRoles;
      if (delRoles?.includes("student")) {
        setdelStudentRole(true);
      }
      if (delRoles?.includes("orger")) {
        setdelStudentRole(true);
      }
      if (delRoles?.includes("lead_orger")) {
        setdelStudentRole(true);
      }
      if (delRoles?.includes("manager")) {
        setdelStudentRole(true);
      }
      setRefreshing(false);
    } catch (e) {
      console.log(e);
    }
  };

  const isOnline = async (status) => {
    setRefreshing(true);
    await users.isOnline(status);
    await loadOnInit();
    setRefreshing(false);
  };

  const punchIn = async (status) => {
    setRefreshing(true);
    await users.allowAttendence(status);
    await loadOnInit();
    setRefreshing(false);
  };

  const approvals = async (status) => {
    setRefreshing(true);
    await users.addApproval(status);
    await loadOnInit();
    setRefreshing(false);
  };

  const allowReg = async (status) => {
    setRefreshing(true);
    await users.allowRegistration(status);
    await loadOnInit();
    setRefreshing(false);
  };

  const handleChangeExp = async () => {
    setRefreshing(true);
    await users.accExp(Number(newExpiryRef.current));
    await loadOnInit();
    setchangeExpiry(false);
    setRefreshing(false);
  };

  const handleChangeSupportLink = async () => {
    setRefreshing(true);
    await users.supportLink(newSupportLinkRef.current);
    await loadOnInit();
    setchangeSupportLink(false);
    setRefreshing(false);
  };

  const handleCheckBox = async (key, value) => {
    console.log(key, value);
    setRefreshing(true);
    await users.delRoles(value, key);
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
      <View style={styles.projectContainer} key={"Total Funds"}>
        <View style={styles.projectItem} key={"Total"}>
          <Text style={styles.projectName}>Total Funds</Text>
          <Text
            style={styles.projectPer}
          >{`Rs ${paramsRef.current?.totalFunds}`}</Text>
        </View>
      </View>

      <React.Fragment key={"Support Link"}>
        {changeSupportLinkRef.current === false ? (
          <View style={styles.projectItem} key={`1`}>
            <Text style={styles.projectName}>Support Link</Text>
            <Text
              style={styles.projectPer}
              onPress={() => {
                setchangeSupportLink(!changeSupportLinkRef.current);
              }}
            >
              {paramsRef.current?.supportLink}
            </Text>
          </View>
        ) : (
          <View style={styles.projectItem} key={`1`}>
            <TextInput
              placeholder="Enter new link"
              style={styles.projectName}
              value={paramsRef.current?.supportLink}
              keyboardType={"default"}
              autoFocus={true}
              onChangeText={(text) => setnewSupportLink(text)}
              focusable={true}
            />
            <Feather
              name="check"
              size={24}
              color="black"
              style={styles.projectPer}
              onPress={() => handleChangeSupportLink()}
            />
            <Entypo
              name="cross"
              size={24}
              color="black"
              style={styles.projectPer}
              onPress={() => {
                setchangeSupportLink(!changeSupportLinkRef.current);
              }}
            />
          </View>
        )}
      </React.Fragment>

      <React.Fragment key={"New accounts expires"}>
        {changeExpiryRef.current === false ? (
          <View style={styles.projectItem} key={`1`}>
            <Text style={styles.projectName}>
              New accounts expires in (days)
            </Text>
            <Text
              style={styles.projectPer}
              onPress={() => {
                setchangeExpiry(!changeExpiryRef.current);
              }}
            >
              {paramsRef.current?.accountExpires}
            </Text>
          </View>
        ) : (
          <View style={styles.projectItem} key={`1`}>
            <TextInput
              placeholder="Enter days"
              style={styles.projectName}
              keyboardType={"default"}
              autoFocus={true}
              onChangeText={(text) => setnewExpiry(text)}
              focusable={true}
            />
            <Feather
              name="check"
              size={24}
              color="black"
              style={styles.projectPer}
              onPress={() => handleChangeExp()}
            />
            <Entypo
              name="cross"
              size={24}
              color="black"
              style={styles.projectPer}
              onPress={() => {
                setchangeExpiry(!changeExpiryRef.current);
              }}
            />
          </View>
        )}
      </React.Fragment>

      <View style={styles.projectContainer} key={"Active Status"}>
        <View style={styles.projectItem} key={"Active"}>
          <Text style={styles.projectName}>Server status</Text>
          <Switch
            trackColor={{ false: "#767577", true: "#81b0ff" }}
            thumbColor={paramsRef.current?.isOnline ? "#f5dd4b" : "#f4f3f4"}
            ios_backgroundColor="#3e3e3e"
            onValueChange={(value) => {
              console.log(value);
              isOnline(value);
            }}
            value={paramsRef.current?.isOnline}
          />
        </View>
      </View>

      <View style={styles.projectContainer} key={"Attendence"}>
        <View style={styles.projectItem} key={"Attendence"}>
          <Text style={styles.projectName}>Allow PunchIn </Text>
          <Switch
            trackColor={{ false: "#767577", true: "#81b0ff" }}
            thumbColor={paramsRef.current?.allowPunchIn ? "#f5dd4b" : "#f4f3f4"}
            ios_backgroundColor="#3e3e3e"
            onValueChange={(value) => {
              console.log(value);
              punchIn(value);
            }}
            value={paramsRef.current?.allowPunchIn}
          />
        </View>
      </View>

      <View style={styles.projectContainer} key={"Approval"}>
        <View style={styles.projectItem} key={"Approval for Registration"}>
          <Text style={styles.projectName}>Approval for Registration </Text>
          <Switch
            trackColor={{ false: "#767577", true: "#81b0ff" }}
            thumbColor={
              paramsRef.current?.needRegistrationApproval
                ? "#f5dd4b"
                : "#f4f3f4"
            }
            ios_backgroundColor="#3e3e3e"
            onValueChange={(value) => {
              console.log(value);
              approvals(value);
            }}
            value={paramsRef.current?.needRegistrationApproval}
          />
        </View>
      </View>

      <View style={styles.projectContainer} key={"Allow Registration"}>
        <View style={styles.projectItem} key={"Allow Registration"}>
          <Text style={styles.projectName}>Allow Registration </Text>
          <Switch
            trackColor={{ false: "#767577", true: "#81b0ff" }}
            thumbColor={
              paramsRef.current?.allowRegistration ? "#f5dd4b" : "#f4f3f4"
            }
            ios_backgroundColor="#3e3e3e"
            onValueChange={(value) => {
              console.log(value);
              allowReg(value);
            }}
            value={paramsRef.current?.allowRegistration}
          />
        </View>
      </View>

      <View
        style={styles.projectContainer}
        key={"Delete Expired Accounts from DB"}
      >
        <View
          style={styles.projectItem}
          key={"Delete Expired Accounts from DB"}
        >
          <Text style={styles.projectName}>
            Delete Expired Accounts from DB
          </Text>
          <Switch
            trackColor={{ false: "#767577", true: "#81b0ff" }}
            thumbColor={
              paramsRef.current?.deleteExpiredAccountsFromDB
                ? "#f5dd4b"
                : "#f4f3f4"
            }
            ios_backgroundColor="#3e3e3e"
            onValueChange={(value) => {
              console.log(value);
              allowReg(value);
            }}
            value={paramsRef.current?.deleteExpiredAccountsFromDB}
          />
        </View>
      </View>

      <View style={styles.projectContainer} key={"Roles to remove"}>
        <View style={styles.projectItem} key={"Rolestoremove"}>
          <Text style={styles.projectName}>
            Apply Delete Expired Accounts from DB for roles
          </Text>
        </View>
        <View style={styles.projectItem} key={"Student"}>
          <Text style={styles.projectName}>Student</Text>
          <CheckBox
            disabled={false}
            value={delStudentRoleRef.current}
            onValueChange={(newValue) => {
              setdelStudentRole(newValue);
              handleCheckBox("student", newValue);
            }}
          />
        </View>

        <View style={styles.projectItem} key={"orger"}>
          <Text style={styles.projectName}>Orger</Text>
          <CheckBox
            disabled={false}
            value={delOrgerRoleRef.current}
            onValueChange={(newValue) => {
              setdelOrgerRole(newValue);
              handleCheckBox("orger", newValue);
            }}
          />
        </View>
        <View style={styles.projectItem} key={"lead_orger"}>
          <Text style={styles.projectName}>Lead Orger</Text>
          <CheckBox
            disabled={false}
            value={delLeadOrgerRoleRef.current}
            onValueChange={(newValue) => {
              setdelLeadOrgerRole(newValue);
              handleCheckBox("lead_orger", newValue);
            }}
          />
        </View>
        <View style={styles.projectItem} key={"Manager"}>
          <Text style={styles.projectName}>Manager</Text>
          <CheckBox
            disabled={false}
            value={delManagerRoleRef.current}
            onValueChange={(newValue) => {
              setdelManagerRole(newValue);
              handleCheckBox("manager", newValue);
            }}
          />
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 10,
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
  },
});

export default ControlPanelScreen;

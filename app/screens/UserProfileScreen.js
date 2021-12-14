import { Entypo, Feather, MaterialCommunityIcons } from "@expo/vector-icons";
import dayjs from "dayjs";
import * as Clipboard from "expo-clipboard";
import React, { useEffect } from "react";
import {
  Image,
  Linking,
  Picker,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  ToastAndroid,
  TouchableOpacity,
  View,
} from "react-native";
import useState from "react-usestateref";
import users from "../api/users";
import AppModel from "../components/Model";
import colors from "../config/colors";

function UserProfileScreen({ navigation }) {
  const [refreshing, setRefreshing, refreshingRef] = useState(false);
  const [reload, setReload, reloadRef] = useState(false);
  const [selectUser, setselectUser, selectUserRef] = useState({});
  const [changePassword, setchangePassword, changePasswordRef] =
    useState(false);
  const [newName, setnewName, newNameRef] = useState("");
  const [changeName, setchangeName, changeNameRef] = useState(false);
  const [newPassword, setnewPassword, newPasswordRef] = useState("");
  const [showQR, setShowQR, showQRRef] = useState(false);
  const [changingUser, setchangingUser, changingUserRef] = useState(false);
  const [qrUrl, setqrUrl, qrUrlRef] = useState("");
  const [qrSecret, setqrSecret, qrSecretRef] = useState("");

  const loadOnInit = async () => {
    try {
      setRefreshing(true);
      await getMyData();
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
    if (key === "branch") {
      await users.updateUser(
        JSON.stringify({
          email: selectUserRef.current?.email,
          branch: value,
          active: selectUserRef.current?.active,
        })
      );
    }
    // if (key === "mfa") {
    //   const x = await users.updateUser(
    //     JSON.stringify({
    //       email: selectUserRef.current?.email,
    //       mfa: value,
    //       active: selectUserRef.current?.active,
    //     }),
    //     (notify = !value)
    //   );
    //   if (x?.status === 200 && value) {
    //     setShowQR(true);
    //     setqrSecret(x?.data?.message);
    //     setqrUrl(x?.data?.nextActions);
    //   }
    // }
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
    await getMyData();
    setRefreshing(false);
  };

  const getMyData = async () => {
    const op = await users.myData();
    // console.log("op data", op);
    if (op?.status === 200) {
      setselectUser(op?.data);
    }
    setReload(!reloadRef.current);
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
          <Text>
            You can add manually using the below code OR {"\n"}
            <Text style={{ fontWeight: "bold" }}>
              click on QR Code to add automatically
            </Text>
          </Text>
          <View style={styles.projectItem}>
            <Text style={styles.secret}>{qrSecretRef.current}</Text>

            <TouchableOpacity
              style={styles.projectPer}
              onPress={() => {
                Clipboard.setString(qrSecretRef.current);
                ToastAndroid.show(
                  "Copied" + qrSecretRef.current.toString(),
                  ToastAndroid.SHORT
                );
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
          <TouchableOpacity
            style={styles.bill_image}
            onPress={() => {
              Linking.openURL(
                "otpauth://totp/TOSS:" +
                  selectUserRef.current?.email +
                  "?secret=" +
                  qrSecretRef.current
              );
            }}
          >
            <Image
              style={styles.bill_image}
              source={{
                uri: qrUrlRef.current,
              }}
            />
          </TouchableOpacity>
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

            <View style={styles.projectItem} key={"Active"}>
              <Text style={styles.projectName}>
                {`Your account expires on ${dayjs(
                  selectUserRef.current?.expiryDate || "pp"
                ).format("MMM D, YYYY")}`}
              </Text>
            </View>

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

            {/*<View style={styles.projectItem} key={"MFA"}>*/}
            {/*  <Text style={styles.projectName}>Two Step Verification</Text>*/}
            {/*  <Switch*/}
            {/*    trackColor={{ false: "#767577", true: "#81b0ff" }}*/}
            {/*    thumbColor={selectUserRef.current?.mfa ? "#f5dd4b" : "#f4f3f4"}*/}
            {/*    ios_backgroundColor="#3e3e3e"*/}
            {/*    onValueChange={(value) => {*/}
            {/*      console.log(value);*/}
            {/*      handleUserDataChange("mfa", value);*/}
            {/*    }}*/}
            {/*    value={selectUserRef.current?.mfa}*/}
            {/*  />*/}
            {/*</View>*/}

            {/*{selectUserRef.current?.secret !== "no Secret" && (*/}
            {/*  <View style={styles.projectItem} key={"Secure Key"}>*/}
            {/*    <Text style={styles.projectName}>Secret Key</Text>*/}
            {/*    <TouchableOpacity*/}
            {/*      style={styles.projectPer}*/}
            {/*      onPress={() => {*/}
            {/*        Linking.openURL(*/}
            {/*          "otpauth://totp/TOSS:" +*/}
            {/*            selectUserRef.current?.email +*/}
            {/*            "?secret=" +*/}
            {/*            selectUserRef.current?.secret*/}
            {/*        );*/}
            {/*      }}*/}
            {/*    >*/}
            {/*      <MaterialCommunityIcons*/}
            {/*        style={styles.projectPer}*/}
            {/*        name="shield-link-variant"*/}
            {/*        size={24}*/}
            {/*        color="black"*/}
            {/*      />*/}
            {/*    </TouchableOpacity>*/}
            {/*    <TouchableOpacity*/}
            {/*      style={styles.projectPer}*/}
            {/*      onPress={() => {*/}
            {/*        Clipboard.setString(selectUserRef.current?.secret);*/}
            {/*        ToastAndroid.show(*/}
            {/*          "Copied" + selectUserRef.current?.secret,*/}
            {/*          ToastAndroid.SHORT*/}
            {/*        );*/}
            {/*      }}*/}
            {/*    >*/}
            {/*      <Entypo*/}
            {/*        name="copy"*/}
            {/*        size={24}*/}
            {/*        color="black"*/}
            {/*        style={styles.copyIcon}*/}
            {/*      />*/}
            {/*    </TouchableOpacity>*/}
            {/*  </View>*/}
            {/*)}*/}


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
                  <Picker.Item label="CSE" value="CSE" key="CSE" />
                  <Picker.Item label="IT" value="IT" key="IT" />
                  <Picker.Item label="ECE" value="ECE" key="ECE" />
                  <Picker.Item label="EEE" value="EEE" key="EEE" />
                  <Picker.Item label="CIVIL" value="CIVIL" key="CIVIL" />
                  <Picker.Item label="MECH" value="MECH" key="MECH" />
                </Picker>
              </>
            </View>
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
  picker: { flex: 1, flexDirection: "row", minWidth: 150, maxWidth: 150 },
  projectContainer: {
    margin: 8,
    borderRadius: 15,
    overflow: "hidden",
    paddingBottom: 10,
  },
  secret: {
    fontSize: 10,
    paddingRight: 5,
    flex: 1,
  },
  bill_image: {
    height: 220,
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
    color: colors.black,
  },
  addIcon: {
    flex: 1,
    flexDirection: "row",
    marginRight: 1,
    marginLeft: 10,
    textAlign: "right",
  },
  copyIcon: {
    flex: 1,
    flexDirection: "row",
    alignItems: "flex-end",
    alignContent: "flex-end",
    alignSelf: "flex-end",
    marginRight: 1,
    textAlign: "right",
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

export default UserProfileScreen;

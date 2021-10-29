import React, { useEffect } from "react";
import { StyleSheet } from "react-native";
import { WebView } from "react-native-webview";
import useState from "react-usestateref";
import storage from "../auth/storage";

function DownloadAttendenceScreen({ navigation }) {
  const [Authorization, setAuthorization, AuthorizationRef] = useState("");
  const [userId, setuserId, userIdRef] = useState("");

  const getData = async () => {
    const Authorization = await storage.getToken();
    const userId = await storage.getUserId();

    setAuthorization(Authorization);
    setuserId(userId);
  };

  useEffect(() => {
    getData();
  }, []);

  return (
    <>
      {console.log(AuthorizationRef.current, userIdRef.current)}
      <WebView
        source={{
          uri: "https://uriic-toss-api.herokuapp.com/api/attendence/download",
          headers: {
            Authorization: AuthorizationRef.current,
            userId: userIdRef.current,
          },
        }}
        sharedCookiesEnabled={true}
      />
    </>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    justifyContent: "flex-end",
    alignItems: "center",
  },
  buttonsContainer: {
    padding: 20,
    width: "100%",
  },
  logo: {
    width: 250,
    height: 200,
    marginTop: 20,
  },
  logoContainer: {
    position: "absolute",
    top: 70,
    alignItems: "center",
  },
  tagline: {
    fontSize: 25,
    fontWeight: "600",
    paddingVertical: 20,
  },
});

export default DownloadAttendenceScreen;

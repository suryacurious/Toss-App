import React, { useEffect } from "react";
import { StyleSheet, Button, Linking } from "react-native";
import { WebView } from "react-native-webview";
import useState from "react-usestateref";
import storage from "../auth/storage";
import settings from "../config/settings";

function DownloadAttendenceScreen({ navigation }) {
  const [Authorization, setAuthorization, AuthorizationRef] = useState("");
  const [userId, setuserId, userIdRef] = useState("");

  const getData = async () => {
    const Authorization = await storage.getToken();
    const userId = await storage.getUserId();

    setAuthorization(Authorization);
    setuserId(userId);

    Linking.openURL(
      `${settings.apiUrl}/attendence/download?Authorization=${AuthorizationRef.current}&userId=${userIdRef.current}`
    ).catch((err) => {
      console.error("Failed opening page because: ", err);
    });
  };

  useEffect(() => {
    getData();
  }, []);

  return (
    <>
      <WebView
        source={{
          uri: `${settings.apiUrl}`,
          headers: {
            "Content-Type": "application/vnd.ms-excel",
          },
        }}
        sharedCookiesEnabled={true}
        allowFileAccessFromFileURLs={true}
        renderLoading={true}
        pullToRefreshEnabled={true}
        dataDetectorTypes={"all"}
        javaScriptEnabled={true}
        domStorageEnabled={true}
        allowFileAccess={true}
        allowingReadAccessToURL={true}
        mixedContentMode={"always"}
        onFileDownload={({ nativeEvent: { downloadUrl } }) =>
          console.log(downloadUrl)
        }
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

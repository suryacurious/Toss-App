import React, { useEffect, useState } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { LogBox } from "react-native";
import { DarkTheme } from "@react-navigation/native";
import { AppLoading } from "expo";
import { AppearanceProvider, useColorScheme } from "react-native-appearance";

import navigationTheme from "./app/navigation/navigationTheme";
import AppNavigator from "./app/navigation/AppNavigator";
import OfflineNotice from "./app/components/OfflineNotice";
import AuthNavigator from "./app/navigation/AuthNavigator";
import AuthContext from "./app/auth/context";
import authStorage from "./app/auth/storage";
import TeamsProtectPasswordScreen from "./app/screens/TeamsProtectPasswordScreen";

import authApi from "./app/api/auth";
import TestimonialsScreen from "./app/screens/TestimonialsScreen";
import DownloadAttendenceScreen from "./app/screens/DownloadAttendenceScreen";

LogBox.ignoreAllLogs();

export default function App() {
  const [userId, setUserId] = useState();
  const [authCode, setAuthCode] = useState();
  const [isReady, setIsReady] = useState(false);

  const restoreUser = async () => {
    const user = await authStorage.getUserId();
    const code = await authStorage.getToken();
    if (user && code) {
      setUserId(user);
      setAuthCode(code);
    }
  };

  useEffect(() => {
    authApi.status();
    restoreUser();
  }, []);

  const scheme = useColorScheme();
  // console.log("Theme", scheme);
  return (
    <AuthContext.Provider value={{ userId, setUserId, authCode, setAuthCode }}>
      <OfflineNotice />
      <NavigationContainer
        theme={scheme === "dark" ? DarkTheme : navigationTheme}
      >
        {userId && authCode ? <AppNavigator /> : <AuthNavigator />}
      </NavigationContainer>
    </AuthContext.Provider>
  );
}

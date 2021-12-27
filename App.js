import {NavigationContainer} from "@react-navigation/native";
import React, {useEffect, useState} from "react";
import {LogBox, ToastAndroid} from "react-native";
import {useColorScheme} from "react-native-appearance";
import authApi from "./app/api/auth";
import AuthContext from "./app/auth/context";
import authStorage from "./app/auth/storage";
import OfflineNotice from "./app/components/OfflineNotice";
import AppNavigator from "./app/navigation/AppNavigator";
import AuthNavigator from "./app/navigation/AuthNavigator";
import {navigationRef} from "./app/navigation/rootNavigation";
import navigationTheme from "./app/navigation/navigationTheme";
import logger from "./app/utility/logger";
import * as Updates from 'expo-updates';

LogBox.ignoreAllLogs();
if (!__DEV__) {
    logger.start();
}

// Prompting user about environment
if (Updates.releaseChannel.startsWith('stag')) {
    ToastAndroid.show("Welcome to Staging Mode", ToastAndroid.SHORT);
} else if (Updates.releaseChannel.startsWith('prod')) {
    ToastAndroid.show("Welcome to Production Mode", ToastAndroid.SHORT);
} else {
    ToastAndroid.show(`Welcome to Dev (${Updates.releaseChannel?.toUpperCase()}) Mode`, ToastAndroid.SHORT);
}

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
        <AuthContext.Provider value={{userId, setUserId, authCode, setAuthCode}}>
            <OfflineNotice/>
            <NavigationContainer ref={navigationRef} theme={navigationTheme}>
                {userId && authCode ? <AppNavigator/> : <AuthNavigator/>}
            </NavigationContainer>
        </AuthContext.Provider>
    );
}

import Constants from "expo-constants";
import * as Updates from 'expo-updates';

const settings = {
    local: {
        apiUrl: "https://uriic-toss-api.herokuapp.com/api",
        beta: true
    },
    dev: {
        apiUrl: "https://uriic-toss-api.herokuapp.com/api",
        beta: true
    },
    prod: {
        apiUrl: "https://uriic-toss-api.herokuapp.com/api",
        beta: false
    },
};

// https://docs.expo.dev/distribution/release-channels/
// https://docs.expo.dev/bare/updating-your-app/
// https://docs.expo.dev/build/eas-json/#build-profiles
// https://docs.expo.dev/build-reference/variants/
// https://docs.expo.dev/build/internal-distribution/
// https://docs.expo.dev/distribution/advanced-release-channels/

const getCurrentSettings = () => {
    console.log("Current release channel", Updates.releaseChannel);
    if (__DEV__) return settings.local;
    if (Updates.releaseChannel.startsWith('dev')) return settings.dev;
    if (Updates.releaseChannel.startsWith('prod')) return settings.prod;
    return settings.dev;
};

export default getCurrentSettings();

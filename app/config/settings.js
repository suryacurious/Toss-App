import Constants from "expo-constants";
import * as Updates from 'expo-updates';

const settings = {
    dev: {
        apiUrl: "https://uriic-toss-api.herokuapp.com/api",
    },
    stg: {
        apiUrl: "https://uriic-toss-api.herokuapp.com/api",
    },
    prod: {
        apiUrl: "https://uriic-toss-api.herokuapp.com/api",
    },
};

// https://docs.expo.dev/distribution/release-channels/
// https://docs.expo.dev/bare/updating-your-app/
// https://docs.expo.dev/build/eas-json/#build-profiles
// https://docs.expo.dev/build-reference/variants/
// https://docs.expo.dev/build/internal-distribution/
// https://docs.expo.dev/distribution/advanced-release-channels/

const getCurrentSettings = () => {
    if (__DEV__) return settings.dev;
    if (Updates.releaseChannel.startsWith('stag')) return settings.stg;
    if (Updates.releaseChannel.startsWith('prod')) return settings.prod;
};

export default getCurrentSettings();

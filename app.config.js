console.log("APP_ENV", process.env.APP_ENV);
const IS_DEV = process.env.APP_ENV?.includes("dev");

export default {
    name: IS_DEV ? "TOSS (DEV)" : "TOSS",
    slug: "Toss",
    platforms: [
        "ios",
        "android",
        "web"
    ],
    version: "2.0.3",
    orientation: "portrait",
    icon: "./app/assets/icon.png",
    splash: {
        image: "./app/assets/logo-transperant.png",
        resizeMode: "contain",
        backgroundColor: "#000000"
    },
    plugins: [
        [
            "expo-image-picker",
            {
                "photosPermission": "The app require accesses your photos",
                "cameraPermission": "The app require accesses your photos"
            }
        ],
        [
            "expo-notifications",
            {
                "icon": "./app/assets/icon.png",
                "color": "#ffffff",
                "sounds": []
            }
        ],
        [
            "expo-location",
            {
                "isAndroidBackgroundLocationEnabled": true
            }
        ]
    ],
    extra: {
        bugsnag: {
            "apiKey": "f1d39986aee9eb3f5c283092be5b8104"
        }
    },
    updates: {
        "fallbackToCacheTimeout": 0
    },
    assetBundlePatterns: [
        "**/*"
    ],
    ios: {
        bundleIdentifier: IS_DEV ? "com.surya.toss.dev" : "com.surya.toss",
        supportsTablet: true,
        buildNumber: "2.0.1",
        userInterfaceStyle: "automatic"
    },
    android: {
        package: IS_DEV ? "com.surya.toss.dev" : "com.surya.toss",
        versionCode: 9,
        permissions: [
            "ACCESS_COARSE_LOCATION",
            "ACCESS_FINE_LOCATION",
            "ACCESS_BACKGROUND_LOCATION",
            "NOTIFICATIONS"
        ],
        googleServicesFile: "./google-services.json"
    },
    description: "Operations application for URIIC",
    notification: {
        "iosDisplayInForeground": true
    },
    packagerOpts: {
        "nonPersistent": "--nonPersistent"
    }
};
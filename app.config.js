const IS_DEV = process.env.APP_VARIANT === "development";

export default {
    name: IS_DEV ? "TOSS(DEV)" : "TOSS",
    slug: "Toss",
    ios: {
        bundleIdentifier: IS_DEV ? "com.surya.toss.dev" : "com.surya.toss",
    },
    android: {
        package: IS_DEV ? "com.surya.toss.dev" : "com.surya.toss",
    },
};
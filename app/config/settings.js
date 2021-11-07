import Constants from "expo-constants";

const settings = {
  dev: {
    apiUrl: "https://uriic-toss-api.herokuapp.com/api",
  },
  prod: {
    apiUrl: "https://uriic-toss-api.herokuapp.com/api",
  },
};

const getCurrentSettings = () => {
  if (__DEV__) return settings.dev;
  return settings.prod;
};

export default getCurrentSettings();

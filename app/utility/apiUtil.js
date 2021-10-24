import { ToastAndroid } from "react-native";
const logOutSeries = [401, 500];

const responseAction = async (response, notify = true) => {
  console.log(
    "From Util",
    response.ok,
    notify,
    response.data?.message,
    response.data?.nextActions
  );

  if (notify) {
    if (response.ok === false) {
      if (response.data?.message) {
        ToastAndroid.show(response.data?.message, ToastAndroid.LONG);
      }
      if (response.data?.nextActions) {
        ToastAndroid.show(response.data?.nextActions, ToastAndroid.SHORT);
      }
    } else {
      if (response.data?.message) {
        ToastAndroid.show(response.data?.message, ToastAndroid.LONG);
      }
    }
  }

  return response;
};

export default { responseAction };

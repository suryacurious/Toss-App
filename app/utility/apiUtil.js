import { ToastAndroid, NativeModules, DevSettings } from "react-native";
import useAuth from "../auth/useAuth";
import authStorage from "../auth/storage";

const logOutSeries = [401, 500];

const responseAction = async (response, notify = true) => {
  // const { logOut } = useAuth();

  console.log(
    "From Util",
    response.ok,
    response?.status,
    response.data?.message,
    response.data?.nextActions
  );

  if (
    logOutSeries.includes(response?.status) ||
    response?.status === undefined
  ) {
    authStorage.removeToken();
    DevSettings.reload();
    NativeModules.DevSettings.reload();
  }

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

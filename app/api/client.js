import { ToastAndroid, NativeModules, DevSettings } from "react-native";
import { create } from "apisauce";
import axios from "axios";
import cache from "../utility/cache";
import authStorage from "../auth/storage";
import authApi from "./auth";
import logOut from "../auth/useAuth";
import apiUtil from "../utility/apiUtil";

const logOutSeries = [401, 500];

const handler = async (axiosConfig, notify = true) => {
  axios.defaults.baseURL = authApi.baseURL;
  axios.defaults.headers.common["Authorization"] = await authStorage.getToken();
  axios.defaults.headers.common["userId"] = await authStorage.getUserId();

  let response = {};
  let error = {};
  let isError = false;
  try {
    response = await axios.request(axiosConfig);
  } catch (err) {
    error = err;
    isError = true;
    console.log(
      "Error",
      err?.response?.data,
      err?.response?.status,
      response?.status
    );
  }
  if (
    logOutSeries.includes(response?.status) ||
    logOutSeries.includes(error?.status)
  ) {
    console.log("reference for logout", response);
    await authStorage.removeToken();
    DevSettings.reload();
    NativeModules.DevSettings.reload();
  }

  if (notify) {
    if (response?.data) {
      if (response.data?.message) {
        ToastAndroid.show(response.data?.message, ToastAndroid.LONG);
      }
    } else {
      if (error?.response?.data?.message) {
        ToastAndroid.show(error?.response?.data?.message, ToastAndroid.LONG);
      }
      if (error?.response?.data?.nextActions) {
        ToastAndroid.show(
          error?.response?.data?.nextActions,
          ToastAndroid.SHORT
        );
      }
    }
  }
  console.log("response", response?.status, "Error", isError, error?.response);

  if (isError) {
    return error.response;
  }
  return response;
};

export default handler;

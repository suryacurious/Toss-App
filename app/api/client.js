import { create } from "apisauce";
import cache from "../utility/cache";
import authStorage from "../auth/storage";
import authApi from "./auth";
import logOut from "../auth/useAuth";
import { StyleSheet, Image, ToastAndroid } from "react-native";

const logOutSeries = [401, 500];

const apiClient = create({
  baseURL: authApi.baseURL,
});

apiClient.addAsyncRequestTransform(async (request) => {
  const authToken = await authStorage.getToken();
  const userId = await authStorage.getUserId();
  if (!authToken || !userId) return;
  request.headers["Authorization"] = authToken;
  request.headers["userId"] = userId;
});

const get = apiClient.get;
apiClient.get = async (
  url,
  params,
  axiosConfig,
  notifyError = true,
  notifySuccess = true
) => {
  const response = await get(url, params, axiosConfig);
  // console.log("reached client", response);
  if (logOutSeries.includes(response.status)) {
    // TODO , Need to add logout call
  }
  if (response.ok === false) {
    setMessage(response.data?.message);
    if (response.data?.nextActions) {
      if (notifyError) {
        ToastAndroid.show(response.data?.nextActions, ToastAndroid.LONG);
      }
    }
  } else {
    if (notifySuccess) {
      if (response.data?.message) {
        ToastAndroid.show(response.data?.message, ToastAndroid.LONG);
      }
    }
  }

  cache.store(url, response.data);
  return response;
};

export default apiClient;

import { create } from "apisauce";
import cache from "../utility/cache";
import authStorage from "../auth/storage";
import authApi from "./auth";
import logOut from "../auth/useAuth";
import { StyleSheet, Image, ToastAndroid } from "react-native";
import apiUtil from "../utility/apiUtil";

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
apiClient.get = async (url, params, axiosConfig) => {
  const response = await get(url, params, axiosConfig);
  cache.store(url, response.data);
  return response;
};

export default apiClient;

import { create } from "apisauce";
import cache from "../utility/cache";
import authStorage from "../auth/storage";
import authApi from "./auth";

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

  // console.log(url, params, JSON.stringify(response));

  console.log("reached client");

  // if (response.ok) {
  cache.store(url, response.data);
  return response;
  // }

  // const data = await cache.get(url);
  // return data ? { ok: true, data } : response;
};

export default apiClient;

import * as SecureStore from "expo-secure-store";
import jwtDecode from "jwt-decode";

const userIdKey = "userId";
const authCodeKey = "authCode";

const storeToken = async (userId, authToken) => {
  try {
    await SecureStore.setItemAsync(userIdKey, userId);
    await SecureStore.setItemAsync(authCodeKey, authToken);
    console.log("stored Tokens", await getToken(), await getUserId());
  } catch (error) {
    console.log("Error storing the auth token", error);
  }
};

const getToken = async () => {
  try {
    return await SecureStore.getItemAsync(authCodeKey);
  } catch (error) {
    console.log("Error getting the auth token", error);
  }
};

const getUserId = async () => {
  try {
    return await SecureStore.getItemAsync(userIdKey);
  } catch (error) {
    console.log("Error getting the auth token", error);
  }
};

const removeToken = async () => {
  try {
    await SecureStore.deleteItemAsync(userIdKey);
    await SecureStore.deleteItemAsync(authCodeKey);
    console.log(
      "After removing tokens left => ",
      await getToken(),
      await getUserId()
    );
  } catch (error) {
    console.log("Error removing the auth token", error);
  }
};

export default { getToken, getUserId, removeToken, storeToken };

import { useContext } from "react";
import jwtDecode from "jwt-decode";

import AuthContext from "./context";
import authStorage from "./storage";
import authApi from "../api/auth";

export default useAuth = () => {
  const { userId, setUserId, authCode, setAuthCode } = useContext(AuthContext);

  const logIn = async (id, code) => {
    setUserId(id);
    setAuthCode(code);
    await authStorage.storeToken(id, code);
  };

  const logOut = () => {
    authApi.logOut(authStorage.getUserId(), authStorage.getToken());
    authStorage.removeToken();
    setUserId(null);
    setAuthCode(null);
  };

  return { userId, authCode, logIn, logOut };
};

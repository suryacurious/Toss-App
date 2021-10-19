import { useContext } from "react";
import jwtDecode from "jwt-decode";

import AuthContext from "./context";
import authStorage from "./storage";
import authApi from "../api/auth";

export default useAuth = () => {
  const { userId, setUserId, authCode, setAuthCode } = useContext(AuthContext);

  const logIn = (id, code) => {
    setUserId(id);
    setAuthCode(code);
    authStorage.storeToken(id, code);
  };

  const logOut = () => {
    authStorage.removeToken();
    authApi.logOut(authStorage.getUserId(), authStorage.getToken());
    setUserId(null);
    setAuthCode(null);
  };

  return { userId, authCode, logIn, logOut };
};

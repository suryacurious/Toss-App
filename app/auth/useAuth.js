import { useContext } from "react";
import authApi from "../api/auth";
import AuthContext from "./context";
import authStorage from "./storage";


export default useAuth = () => {
  const { userId, setUserId, authCode, setAuthCode } = useContext(AuthContext);

  const logIn = async (id, code) => {
    setUserId(id);
    setAuthCode(code);
    await authStorage.storeToken(id, code);
  };

  const logOut = async () => {
    await authApi.logOut(authStorage.getUserId(), authStorage.getToken());
    await authStorage.removeToken();
    setUserId(null);
    setAuthCode(null);
  };

  return { userId, authCode, logIn, logOut };
};

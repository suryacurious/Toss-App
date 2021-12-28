import {useContext} from "react";
import authApi from "../api/auth";
import AuthContext from "./context";
import authStorage from "./storage";


export default useAuth = () => {
    const {userId, setUserId, userEmail, setUserEmail, authCode, setAuthCode} = useContext(AuthContext);

    const logIn = async (id, code, email) => {
        setUserId(id);
        setAuthCode(code);
        setUserEmail(email);
        await authStorage.storeToken(id, code, email);
    };

    const logOut = async () => {
        await authApi.logOut(authStorage.getUserId(), authStorage.getToken());
        await authStorage.removeToken();
        setUserId(null);
        setAuthCode(null);
        setUserEmail(null);
    };

    return {userId, authCode, userEmail, logIn, logOut};
};

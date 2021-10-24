import React from "react";
import useState from "react-usestateref";
import useAuth from "../auth/useAuth";
import apiUtil from "../utility/apiUtil";

export default useApi = (apiFunc) => {
  const [data, setData, dataRef] = useState([]);
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage, msgRef] = useState("");
  const [nextActions, setNextActions] = useState("");

  const logOutSeries = [401, 500];
  const { logOut } = useAuth();

  const request = async (notify = true, ...args) => {
    console.log("reached request");

    setLoading(true);
    const response = await apiFunc(...args);
    setLoading(false);
    // console.log("Use API Respose", response);
    if (logOutSeries.includes(response.status)) {
      logOut();
    }

    setMessage(response.data?.message);
    setNextActions(response.data?.nextActions);
    setData(response.data);
    // console.log("Use API Respose", response.ok, notify, data, dataRef.current);

    if (response.ok === false) {
      setError(true);
    } else {
      setError(false);
    }
    return await apiUtil.responseAction(response);
  };

  return { data, error, message, nextActions, loading, request };
};

import React, { useState } from "react";
import useAuth from "../auth/useAuth";
import { StyleSheet, Image, ToastAndroid } from "react-native";
import Popupbar from "../components/Popupbar";
import { log } from "react-native-reanimated";

export default useApi = (apiFunc) => {
  const [data, setData] = useState([]);
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [nextActions, setNextActions] = useState("");

  const logOutSeries = [401, 500];
  const { logOut } = useAuth();

  const request = async (notify = true, ...args) => {
    console.log("reached request");

    setLoading(true);
    const response = await apiFunc(...args);
    setLoading(false);
    // console.log(response);

    if (logOutSeries.includes(response.status)) {
      logOut();
    }

    if (response.ok === false) {
      setMessage(response.data?.message);
      if (response.data?.nextActions) {
        setNextActions(response.data?.nextActions);
        setError(true);
        if (notify) {
          ToastAndroid.show(response.data?.nextActions, ToastAndroid.LONG);
        }
      }
      setData(response.data);
      console.log("Toast", error, message, nextActions);
      return setError(true);
    }

    if (notify) {
      if (response.data?.message) {
        ToastAndroid.show(response.data?.message, ToastAndroid.LONG);
      }
    }

    setError(false);
    setData(response.data);
  };

  return { data, error, message, nextActions, loading, request };
};

import React, { useState } from "react";
import useAuth from "../auth/useAuth";
import apiUtil from "../utility/apiUtil";

export default useApi = (apiFunc) => {
  const [data, setData] = useState([]);
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [nextActions, setNextActions] = useState("");

  const request = async (notify = true, ...args) => {
    setLoading(true);
    const response = await apiFunc(...args);
    setLoading(false);
    setMessage(response.data?.message);
    setNextActions(response.data?.nextActions);
    setData(response.data);
    console.log(
      "Use API Respose",
      response.ok,
      response.data?.message,
      response.data?.nextActions
    );

    if (response.ok === false) {
      setError(true);
    } else {
      setError(false);
    }
    return response;
  };

  return { data, error, message, nextActions, loading, request };
};

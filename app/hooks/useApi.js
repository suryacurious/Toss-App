import { useState } from "react";
import useAuth from "../auth/useAuth";

export default useApi = (apiFunc) => {
  const [data, setData] = useState([]);
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(false);

  const logOutSeries = [401, 500];
  const { logOut } = useAuth();

  const request = async (...args) => {
    setLoading(true);
    const response = await apiFunc(...args);
    setLoading(false);

    if (logOutSeries.includes(response.status)) {
      logOut();
    }

    if (!response.ok) {
      return setError(true);
    }

    setError(false);
    setData(response.data);
  };

  return { data, error, loading, request };
};

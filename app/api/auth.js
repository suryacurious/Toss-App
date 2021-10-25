import { create } from "apisauce";

const baseURL = "https://uriic-toss-api.herokuapp.com/api";

const api = create({
  baseURL,
});

const login = async (email, password, code) => {
  console.log("calling login Mathod");
  const response = await api.post(
    "/auth/login",
    {},
    {
      headers: {
        email,
        password,
        code,
      },
    }
  );
  console.log("got respo", response);
  return response;
};

const register = async (name, email, password) => {
  const response = await api.post("/auth/register", {
    id: null,
    name,
    email,
    password,
    token: null,
    role: "student",
    ratings: [],
    ProfilePic: null,
    punchin: null,
    punchout: null,
  });
  return response;
};

const logOut = async (userId, Authorization) => {
  // console.log("calling Logout Mathod", userId);
  const response = await api.get(
    "/auth/logout",
    {},
    {
      headers: {
        Authorization,
        userId,
      },
    }
  );
  return response;
};

const status = async () => {
  console.log("calling status Mathod");
  const response = await api.get("/auth/status");
  return response;
};

export default {
  login,
  register,
  logOut,
  baseURL,
  status,
};

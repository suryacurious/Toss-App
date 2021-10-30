import handler from "./client";

const login = async (email, password, code) => {
  console.log("calling login Mathod");
  const response = await handler(
    {
      method: "POST",
      url: "/auth/login",
      headers: {
        email,
        password,
        code,
      },
    },
    false,
    true
  );
  return response;
};

const register = async (name, email, password) => {
  const response = await handler(
    {
      method: "POST",
      url: "/auth/register/",
      data: {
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
      },
    },
    true,
    true
  );
  return response;
};

const logOut = async (userId, Authorization) => {
  // console.log("calling Logout Mathod", userId);
  const response = await handler(
    {
      method: "GET",
      url: "/auth/logout",
    },
    false
  );
  return response;
};

const status = async () => {
  console.log("calling status Method");
  const response = await await handler(
    {
      method: "GET",
      url: "/auth/status",
    },
    false,
    true
  );
  return response;
};

export default {
  login,
  register,
  logOut,
  status,
};

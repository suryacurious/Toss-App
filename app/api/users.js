import client from "./client";

const myData = () => client.get("/user/me");

const punchIn = () => client.put("/user/punchin");
const punchOut = () => client.put("/user/punchout");

const test = (email) => client.get("/auth/email2name", { email });

// Projects
const myProjects = () => client.get("/project/myProjects");

// Password reset
const getProtectedPasswords = () => client.get("/support/getProtectedUsers");

export default {
  myData,
  punchIn,
  punchOut,
  myProjects,
  getProtectedPasswords,
  test,
};

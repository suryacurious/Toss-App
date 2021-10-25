import client from "./client";
import useApi from "../hooks/useApi";

const status = () => client.get("/status");
const myData = () => client.get("/user/me");

const punchIn = () => client.put("/user/punchin");
const punchOut = () => client.put("/user/punchout");

const test = (email) => client.get("/auth/email2name", { email });

// Projects
const myProjects = () => client.get("/project/myProjects");

const setProjectStatus = (projId, status) =>
  client.post(
    "/user/manager/setProjectStatus",
    {},
    {
      headers: {
        projId,
        status,
      },
    }
  );

// Password reset
const getProtectedPasswords = () => client.get("/support/getProtectedUsers");

export default {
  myData,
  punchIn,
  punchOut,
  myProjects,
  getProtectedPasswords,
  test,
  setProjectStatus,
  status
};

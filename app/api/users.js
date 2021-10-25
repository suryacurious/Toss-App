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

const changeProjectLead = (projid, teamlead) =>
  client.put(
    "/project/changeLeader",
    {},
    {
      headers: {
        projid,
        teamlead,
      },
    }
  );

const changeProjectName = (projid, name) =>
  client.put(
    "/project/changeProjName",
    {},
    {
      headers: {
        projid,
        name,
      },
    }
  );

const deleteProjectMember = (projid, delmemid) =>
  client.delete(
    "/project/deleteMember",
    {},
    {
      headers: {
        projid,
        delmemid,
      },
    }
  );

const addProjectTech = (projid, add, tech) =>
  client.post(
    "/project/addTechnology",
    {},
    {
      headers: {
        projid,
        add,
        tech,
      },
    }
  );

const addProjectMem = (projid, newmemid) =>
  client.post(
    "/project/addMembers",
    {},
    {
      headers: {
        projid,
        newmemid,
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
  changeProjectLead,
  changeProjectName,
  deleteProjectMember,
  addProjectTech,
  addProjectMem,
  status,
};

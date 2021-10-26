import client from "./client";
import apiUtil from "../utility/apiUtil";

const status = async () => {
  const x = await client.get("/status");
  return await apiUtil.responseAction(x);
};
const myData = () => client.get("/user/me");

const punchIn = async () => {
  return await apiUtil.responseAction(await client.put("/user/punchin")); 
};

const punchOut = async () => {
  const x = await client.put("/user/punchout");
  return await apiUtil.responseAction(x);
};

const e2n = async (email) => {
  const x = client.get("/auth/email2name", { email });
  return await apiUtil.responseAction(x);
};

// Projects
const myProjects = async () => {
  const x = await client.get("/project/myProjects");
  return await apiUtil.responseAction(x);
};

const setProjectStatus = async (projId, status) => {
  const x = await client.post(
    "/user/manager/setProjectStatus",
    {},
    {
      headers: {
        projId,
        status,
      },
    }
  );
  return await apiUtil.responseAction(x);
};

const changeProjectLead = async (projid, teamlead) => {
  const x = await client.put(
    "/project/changeLeader",
    {},
    {
      headers: {
        projid,
        teamlead,
      },
    }
  );
  return await apiUtil.responseAction(x);
};

const changeProjectName = async (projid, name) => {
  const x = await client.put(
    "/project/changeProjName",
    {},
    {
      headers: {
        projid,
        name,
      },
    }
  );
  return apiUtil.responseAction(x);
};

const deleteProjectMember = async (projid, delmemid) => {
  const x = await client.delete(
    "/project/deleteMember",
    {},
    {
      headers: {
        projid,
        delmemid,
      },
    }
  );
  return apiUtil.responseAction(x);
};

const addProjectTech = async (projid, add, tech) => {
  const x = await client.post(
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
  return apiUtil.responseAction(x);
};

const addProjectMem = async (projid, newmemid) => {
  const x = await client.post(
    "/project/addMembers",
    {},
    {
      headers: {
        projid,
        newmemid,
      },
    }
  );
  return apiUtil.responseAction(x);
};

// Password reset
const getProtectedPasswords = () => client.get("/support/getProtectedUsers");

export default {
  myData,
  punchIn,
  punchOut,
  myProjects,
  getProtectedPasswords,
  e2n,
  setProjectStatus,
  changeProjectLead,
  changeProjectName,
  deleteProjectMember,
  addProjectTech,
  addProjectMem,
  status,
};

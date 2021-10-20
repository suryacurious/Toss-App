import client from "./client";

const myData = () => client.get("/user/me");

const punchIn = () => client.put("/user/punchin");
const punchOut = () => client.put("/user/punchout");

// Projects
const myProjects = () => client.get("/project/myProjects");

export default { myData, punchIn, punchOut, myProjects };

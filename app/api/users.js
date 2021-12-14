import handler from "./client";

const status = async () => {
    return await handler({
        method: "GET",
        url: "/auth/status",
    });
};
const myData = async () =>
    await handler({
        method: "GET",
        url: "/user/me",
    });

const punchIn = async () => {
    return await handler({
        method: "PUT",
        url: "/user/punchin",
    });
};

const punchOut = async () => {
    return await handler({
        method: "PUT",
        url: "/user/punchout",
    });
};

const e2n = async (email) => {
    return await handler({
        method: "GET",
        url: "/auth/email2name",
        params: {
            email,
        },
    });
};

// Projects
const myProjects = async () => {
    return await handler({
        method: "GET",
        url: "/project/myProjects",
    });
};

const createProject = async (projectName) => {
    return await handler({
        method: "POST",
        url: "/project/CreateProject",
        headers: {},
        data: {
            id: null,
            name: projectName,
            teamLead: null,
            members: [],
            technologies: [],
            progress: [],
            total_progress: [],
            equipments: [],
            totalCost: null,
            status: null,
            created: null,
        },
    });
};

const setProjectStatus = async (projId, status) => {
    return await handler({
        method: "POST",
        url: "/user/manager/setProjectStatus",
        headers: {
            projId,
            status,
        },
        data: {},
    });
};

const email2Name = async (email) => {
    console.log("got email 2", email);
    return await handler({
            method: "GET",
            url: "/auth/email2name",
            params: {
                email
            },
        },
        false,
        true);
};

const changeProjectLead = async (projid, teamlead) => {
    return await handler({
        method: "PUT",
        url: "/project/changeLeader",
        headers: {
            projid,
            teamlead,
        },
        data: {},
    });
};

const changeProjectName = async (projid, name) => {
    return await handler({
        method: "PUT",
        url: "/project/changeProjName",
        headers: {
            projid,
            name,
        },
        data: {},
    });
};

const deleteProjectMember = async (projid, delmemid) => {
    return await handler({
        method: "DELETE",
        url: "/project/deleteMember",
        headers: {
            projid,
            delmemid,
        },
        data: {},
    });
};

const deleteProject = async (projId) => {
    return await handler({
        method: "DELETE",
        url: "/project/DeleteProject",
        headers: {
            projId,
        },
        data: {},
    });
};

const addProjectTech = async (projid, add, tech) => {
    return await handler({
        method: "POST",
        url: "/project/addTechnology",
        headers: {
            projid,
            add,
            tech,
        },
        data: {},
    });
};

const addTask = async (projid, taskname, percentage) => {
    return await handler({
        method: "POST",
        url: "project/addProgress",
        headers: {
            projid,
        },
        data: {taskname, tasker: null, date: null, percentage},
    });
};

const addTotalPerc = async (projid, percentage) => {
    return await handler({
        method: "POST",
        url: "project/totalProgress",
        headers: {
            projid,
        },
        data: {percentage},
    });
};

const addProjectMem = async (projid, newmemid) => {
    return await handler({
        method: "POST",
        url: "/project/addMembers",
        headers: {
            projid,
            newmemid,
        },
        data: {},
    });
};

// Password reset
const getProtectedPasswords = async () => {
    return await handler({
        method: "GET",
        url: "/support/getProtectedUsers",
        headers: {},
        data: {},
    });
};

const setPassword = async (subjectEmail) => {
    return await handler({
        method: "PUT",
        url: "/support/setPassword",
        headers: {
            subjectEmail,
        },
    });
};

const delPassword = async (subjectid) => {
    return await handler({
        method: "DELETE",
        url: "/support/delProtectPassword",
        headers: {
            subjectid,
        },
    });
};

const addPassword = async (subjectEmail, subjectName) => {
    return await handler({
        method: "POST",
        url: "/support/protectPassword",
        headers: {
            subjectEmail,
            subjectName,
        },
    });
};

// Testimonials
const getTestimonials = async () => {
    return await handler({
        method: "GET",
        url: "/testimonial/getallTestimonials",
    });
};

const addTestimonial = async (desc, rater) => {
    return await handler({
        method: "POST",
        url: "/testimonial/addTestimonial",
        data: {desc, rater},
    });
};

const deleteTestimonial = async (delid) => {
    return await handler({
        method: "DELETE",
        url: "/testimonial/deleteTestimonial",
        headers: {
            delid,
        },
    });
};

// Purchases
const addPurchase = async (
    purchase_name,
    item_name,
    bill_image,
    item_image,
    quantity,
    item_price
) => {
    return await handler({
        method: "POST",
        url: "/purchase/savePurchase",
        data: {
            purchase_name,
            item_name,
            bill_image,
            item_image,
            quantity,
            item_price,
        },
    });
};

const getPurchases = async () => {
    return await handler({
        method: "GET",
        url: "/purchase/getallPurchase",
    });
};

const deletePurchase = async (purchaseid) => {
    return await handler({
        method: "DELETE",
        url: "/purchase/deletePurchase",
        headers: {
            purchaseid,
        },
    });
};

// Equipments

const getEquipments = async () => {
    return await handler({
        method: "GET",
        url: "/inventory/getInventoryItems",
    });
};

const getEquipmentsUsage = async () => {
    return await handler({
        method: "GET",
        url: "/inventory/getUsage",
    });
};

const getReturnedEquipments = async () => {
    return await handler({
        method: "GET",
        url: "/inventory/getReturns",
    });
};

const addEquipment = async (id, item_name, quantity, projid) => {
    console.log(id, item_name, quantity, typeof quantity, projid);
    return await handler({
        method: "POST",
        url: "/project/addEquipments",
        headers: {projid},
        data: {id, item_name, quantity},
    });
};

const delEquipment = async (id, item_name, quantity, projid, reason) => {
    console.log(id, item_name, quantity, typeof quantity, projid, reason);
    return await handler({
        method: "DELETE",
        url: "/project/removeEquipments",
        headers: {projid, reason},
        data: {id, item_name, quantity},
    });
};

// Manage Users
const getAllUsers = async () => {
    return await handler({
        method: "GET",
        url: "/user/all",
    });
};

const updateUser = async (obj, notify = true) => {
    console.log("calling update user ", JSON.parse(obj));
    return await handler(
        {
            method: "POST",
            url: "/user/updateUser",
            data: JSON.parse(obj),
        },
        notify
    );
};

const setTrats = async (studentid, trait, desc, level) => {
    return await handler({
        method: "POST",
        url: "/user/manager/setTraits",
        headers: {
            studentid,
        },
        data: {trait, desc, level},
    });
};

const delTrats = async (studentid, trait) => {
    return await handler({
        method: "DELETE",
        url: "/user/manager/delTraits",
        headers: {
            studentid,
            trait,
        },
    });
};

// Funds

const getFunds = async () => {
    return await handler({
        method: "GET",
        url: "/funds/getFundsRecord",
    });
};

const delFunds = async (recordid) => {
    return await handler({
        method: "DELETE",
        url: "/funds/deleteFundsRecord",
        headers: {
            recordid,
        },
    });
};

const setFunds = async (source, description, amount) => {
    return await handler({
        method: "POST",
        url: "/funds/setFundsRecord",
        data: {source, description, amount},
    });
};

// control panel
const getParams = async () => {
    return await handler({
        method: "GET",
        url: "/params/getParams",
    });
};

const isOnline = async (status) => {
    return await handler({
        method: "PUT",
        url: "/params/isOnline",
        headers: {
            status,
        },
    });
};

const allowAttendence = async (status) => {
    return await handler({
        method: "PUT",
        url: "/params/allowAttendance",
        headers: {
            status,
        },
    });
};

const addApproval = async (status) => {
    return await handler({
        method: "PUT",
        url: "/params/setRegApproval",
        headers: {
            status,
        },
    });
};

const allowRegistration = async (status) => {
    return await handler({
        method: "PUT",
        url: "/params/allowReg",
        headers: {
            status,
        },
    });
};

const delExpAcc = async (status) => {
    return await handler({
        method: "PUT",
        url: "/params/deleteExpiredAccountsFromDB",
        headers: {
            status,
        },
    });
};

const accExp = async (status) => {
    return await handler({
        method: "PUT",
        url: "/params/accountExpires",
        headers: {
            status,
        },
    });
};

const supportLink = async (status) => {
    return await handler({
        method: "PUT",
        url: "/params/supportLink",
        headers: {
            status,
        },
    });
};

const delRoles = async (add, roleName) => {
    return await handler({
        method: "PUT",
        url: "/params/deleteAccountRoles",
        headers: {
            add,
            role: roleName,
        },
    });
};

export default {
    myData,
    email2Name,
    punchIn,
    getFunds,
    getParams,
    delRoles,
    supportLink,
    accExp,
    addApproval,
    allowRegistration,
    allowAttendence,
    delExpAcc,
    deleteProject,
    isOnline,
    setFunds,
    delFunds,
    punchOut,
    setTrats,
    getAllUsers,
    delTrats,
    updateUser,
    addEquipment,
    delEquipment,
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
    setPassword,
    delPassword,
    addPassword,
    createProject,
    addTask,
    addTotalPerc,
    getTestimonials,
    addTestimonial,
    deleteTestimonial,
    addPurchase,
    getPurchases,
    getEquipments,
    deletePurchase,
    getEquipmentsUsage,
    getReturnedEquipments,
};

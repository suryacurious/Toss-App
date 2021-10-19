import client from "./client";

const myData = () => client.get('/user/me');

export default { myData };

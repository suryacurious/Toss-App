import React from "react";

export const navigationRef = React.createRef();

const navigate = (name, params) => {
  console.log("gsk", name, params);
  navigationRef.current?.navigate(name, params);
};

export default {
  navigate,
};

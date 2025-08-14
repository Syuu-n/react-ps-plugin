import React from "react";

export const Hello = (props) => {
  return <sp-body>こんにちは！, {props.message || "world"} </sp-body>;
};

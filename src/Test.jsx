import React from "react";

const Test = () => {
  let array = ["divya", "harshank", "Deepali", "motu", "chotu"];
  let store = array.filter((val) => {
    return val.toLowerCase().charAt(0) === "d";
  });

  console.log(store);

  return (
    <div>
      {array.filter((val) => {
        return val.toLowerCase().charAt(0) === "h";
      })}
    </div>
  );
};

export default Test;

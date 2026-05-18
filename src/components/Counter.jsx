import React from "react";

const Counter = ({ number }) => {
  return (
    <div>
      <h1 className="counter" style={{ fontSize: "10rem" }}>
        {number}
      </h1>
    </div>
  );
};

export default Counter;

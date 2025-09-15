import React from "react";
import "./TicTacToe.css";

const Xo = ({ value, onClick }) => {
  return (
    <button className={`square ${value ? "filled" : ""}`} onClick={onClick}>
      {value}
    </button>
  );
};

export default Xo;

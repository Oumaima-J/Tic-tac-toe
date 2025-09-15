import React from "react";
import Xo from "./Xo";
import "./TicTacToe.css";

const Board = ({ board, handleClick, isPlayerTurn, winner }) => {
  return (
    <div className={`board ${winner ? "game-over" : ""}`}>
      {board.map((value, index) => (
        <Xo
          key={index}
          value={value}
          onClick={() => !winner && handleClick(index)}
          isPlayerTurn={isPlayerTurn}
        />
      ))}
    </div>
  );
};

export default Board;

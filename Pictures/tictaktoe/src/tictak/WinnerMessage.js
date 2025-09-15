import React from "react";
import "./TicTacToe.css";

const WinnerMessage = ({ winner, resetGame, isSinglePlayer, isXNext }) => {
  let winnerText = "";

  if (winner) {
    // Si le gagnant est "X"
    if (winner === "X") {
      winnerText = isSinglePlayer ? "🎉 Le gagnant est : Joueur 1 !" : "🎉 Le gagnant est : Joueur 1 !";
    }
    // Si le gagnant est "O"
    else if (winner === "O") {
      winnerText = isSinglePlayer ? "🎉 Le gagnant est : L'ordinateur !" : "🎉 Le gagnant est : Joueur 2 !";
    }
  } else {
    winnerText = "😅 Match nul !";
  }

  return (
    <div className="winner-message">
      <p>{winnerText}</p>
      {isSinglePlayer ? (
        <p>Tu joues contre l'ordinateur</p>
      ) : null}
      <button className="reset-button" onClick={resetGame}>
        Rejouer
      </button>
    </div>
  );
};

export default WinnerMessage;


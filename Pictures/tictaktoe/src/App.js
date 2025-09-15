//import './App.css';
//import ButtonFile from './ButtonFile';

//unction App() {
 // return (
    //<div>
      //<h1 style={{ textAlign: 'center' }}>Boutons Interactifs</h1>
      //<ButtonFile />
    //</div>
  ///);
//}

// App.js
import React, { useState, useEffect } from "react";
import Board from "./tictak/Board";
import WinnerMessage from "./tictak/WinnerMessage";
import "./tictak/TicTacToe.css";
import winSound from "./sounds/win.mp3";
import drawSound from "./sounds/draw.mp3";
import clickSound from "./sounds/click.mp3";

function App() {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [isXNext, setIsXNext] = useState(true);
  const [winner, setWinner] = useState(null);
  const [isSinglePlayer, setIsSinglePlayer] = useState(false);

  const handleClick = (index) => {
    if (board[index] || winner) return;

    const newBoard = [...board];
    newBoard[index] = isXNext ? "X" : "O";
    setBoard(newBoard);

    const gameWinner = checkWinner(newBoard);
    if (gameWinner) {
      playSound(winSound);
      setWinner(gameWinner);
    } else if (newBoard.every((square) => square)) {
      playSound(drawSound);
    } else {
      playSound(clickSound);
      setIsXNext(!isXNext);
    }
  };

  const checkWinner = (board) => {
    const winningCombinations = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8],
      [0, 4, 8],
      [2, 4, 6],
    ];

    for (let combination of winningCombinations) {
      const [a, b, c] = combination;
      if (board[a] && board[a] === board[b] && board[a] === board[c]) {
        return board[a];
      }
    }
    return null;
  };

  const minimax = (board, depth, isMaximizing) => {
    const winner = checkWinner(board);
    if (winner === "X") return -10 + depth;
    if (winner === "O") return 10 - depth;
    if (board.every((square) => square)) return 0;  // Draw

    if (isMaximizing) {
      let best = -Infinity;
      for (let i = 0; i < board.length; i++) {
        if (board[i] === null) {
          board[i] = "O";
          best = Math.max(best, minimax(board, depth + 1, false));
          board[i] = null;
        }
      }
      return best;
    } else {
      let best = Infinity;
      for (let i = 0; i < board.length; i++) {
        if (board[i] === null) {
          board[i] = "X";
          best = Math.min(best, minimax(board, depth + 1, true));
          board[i] = null;
        }
      }
      return best;
    }
  };

  const bestMove = () => {
    let bestVal = -Infinity;
    let move = -1;
    for (let i = 0; i < board.length; i++) {
      if (board[i] === null) {
        board[i] = "O";  // Try the move
        let moveVal = minimax(board, 0, false);
        board[i] = null;  // Undo the move
        if (moveVal > bestVal) {
          move = i;
          bestVal = moveVal;
        }
      }
    }
    return move;
  };

  const computerMove = () => {
    const move = bestMove();
    const newBoard = [...board];
    newBoard[move] = "O";
    setBoard(newBoard);

    const gameWinner = checkWinner(newBoard);
    if (gameWinner) {
      playSound(winSound);
      setWinner(gameWinner);
    } else if (newBoard.every((square) => square)) {
      playSound(drawSound);
    } else {
      setIsXNext(true);
    }
  };

  useEffect(() => {
    if (isSinglePlayer && !isXNext && !winner) {
      setTimeout(() => computerMove(), 500);  // Delay to simulate computer thinking
    }
  }, [isXNext, board, winner, isSinglePlayer]);

  const resetGame = () => {
    setBoard(Array(9).fill(null));
    setIsXNext(true);
    setWinner(null);
  };

  const playSound = (sound) => {
    const audio = new Audio(sound);
    audio.play();
  };

  return (
    <div className="tic-tac-toe">
      <h1>Tic-Tac-Toe</h1>
      
      <div className="game-options">
        <button onClick={() => setIsSinglePlayer(false)}>2 Joueurs</button>
        <button onClick={() => setIsSinglePlayer(true)}>1 Joueur (contre l'ordinateur)</button>
      </div>
      <br></br>
      <br></br>
      <br></br>
      <Board
        board={board}
        handleClick={handleClick}
        isPlayerTurn={isXNext}
        winner={winner}
      />
      {(winner || board.every((square) => square)) && (
        <WinnerMessage winner={winner} resetGame={resetGame} isSinglePlayer={isSinglePlayer} />
      )}
    </div>
  );
}

export default App;

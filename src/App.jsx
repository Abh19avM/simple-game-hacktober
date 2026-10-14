import { useState } from "react";
import { emptyBoard, getWinner, isDraw } from "./game.js";
import "./App.css";

function Square({ value, onClick, highlight, disabled }) {
  return (
    <button
      type="button"
      className={`square${highlight ? " square--win" : ""}${value === "O" ? " square--o" : ""}`}
      onClick={onClick}
      disabled={disabled}
      aria-label={value ? `Square occupied by ${value}` : "Empty square"}
    >
      {value}
    </button>
  );
}

export default function App() {
  const [squares, setSquares] = useState(emptyBoard);
  const [xIsNext, setXIsNext] = useState(true);
  const [scores, setScores] = useState({ X: 0, O: 0, draws: 0 });

  const winner = getWinner(squares);
  const draw = isDraw(squares);
  const gameOver = Boolean(winner || draw);

  function handleClick(index) {
    if (squares[index] || gameOver) {
      return;
    }

    const next = squares.slice();
    next[index] = xIsNext ? "X" : "O";
    const nextWinner = getWinner(next);
    const nextDraw = isDraw(next);

    setSquares(next);
    setXIsNext(!xIsNext);

    if (nextWinner) {
      setScores((prev) => ({
        ...prev,
        [nextWinner.player]: prev[nextWinner.player] + 1,
      }));
    } else if (nextDraw) {
      setScores((prev) => ({ ...prev, draws: prev.draws + 1 }));
    }
  }

  function restart() {
    setSquares(emptyBoard());
    setXIsNext(true);
  }

  let status = `Next player: ${xIsNext ? "X" : "O"}`;
  if (winner) {
    status = `${winner.player} wins!`;
  } else if (draw) {
    status = "It's a draw.";
  }

  return (
    <main className="app">
      <header>
        <h1>Tic-Tac-Toe</h1>
        <p className="status" role="status">
          {status}
        </p>
      </header>

      <div className="board" role="grid" aria-label="Tic-tac-toe board">
        {squares.map((value, index) => (
          <Square
            key={index}
            value={value}
            highlight={winner?.line.includes(index)}
            disabled={gameOver || Boolean(value)}
            onClick={() => handleClick(index)}
          />
        ))}
      </div>

      <dl className="scores">
        <div>
          <dt>X</dt>
          <dd>{scores.X}</dd>
        </div>
        <div>
          <dt>Draws</dt>
          <dd>{scores.draws}</dd>
        </div>
        <div>
          <dt>O</dt>
          <dd>{scores.O}</dd>
        </div>
      </dl>

      <button type="button" className="restart" onClick={restart}>
        New game
      </button>
    </main>
  );
}

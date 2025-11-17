'use client'

import { useState } from "react";


export function Board() {

    const [squares, setSquares] = useState<Array<string | null>>(Array(9).fill(null));
    const [xIsNext, setXIsNext] = useState<boolean>(true);
    const [winner, setWinner] = useState<string | null>(null);
    const [isDraw, setIsDraw] = useState<boolean>(false);


  const winningLines = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
    [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
    [0, 4, 8], [2, 4, 6]             // diagonals
  ];

  const calculateWinner = (board: Array<string | null>) =>
    winningLines
      .map(([a, b, c]) =>
        board[a] && board[a] === board[b]  && board[b] === board[c] ? board[a] : null
      )
      .find((result) => result !== null) || null;

  const checkDraw = (board: Array<string | null>) =>
    board.every((square) => square !== null) && calculateWinner(board) === null;

  const handleClick = (index: number) => {
    if (squares[index] || winner) return;

    const updatedBoard = squares.map((val, i) =>
      i === index ? (xIsNext ? 'X' : 'O') : val
    );

    const newWinner = calculateWinner(updatedBoard);
    const newDraw = checkDraw(updatedBoard);

    setSquares(updatedBoard);
    setWinner(newWinner);
    setIsDraw(newDraw);
    setXIsNext((prev) => !prev);
  };

  const resetGame = () => {
    setSquares(Array(9).fill(null));
    setXIsNext(true);
    setWinner(null);
    setIsDraw(false);
  };

  const statusMessage = winner
    ? `Winner: ${winner}`
    : isDraw
    ? "It's a draw!"
    : `Next player: ${xIsNext ? 'X' : 'O'}`;

  return (
    <section style={{display: 'flex', flexDirection: 'column'}}>
      <h1 style={{ textAlign: 'center' }}>TicTacToe</h1>

      <section
        className="boardBase"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 80px)',
          gap: '10px',
          justifyContent: 'center',
          marginBottom: '20px'
        }}
      >
        {squares.map((value, index) => (
          <button
            key={index}
            className="square"
            onClick={() => handleClick(index)}
            style={{
              width: '80px',
              height: '80px',
              fontSize: '24px',
              fontWeight: 'bold',
              cursor: 'pointer'
            }}
          >
            {value}
          </button>
        ))}
      </section>

      <div style={{ textAlign: 'center', marginBottom: '10px' }}>
        <p>{statusMessage}</p>
      </div>

      <div style={{ textAlign: 'center' }}>
        <button id="reset" onClick={resetGame}>Reset</button>
      </div>
    </section>
  );
}
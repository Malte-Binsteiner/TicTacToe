import { useState, useEffect } from "react";

function Game({ socket, username }) {
  const [isLoading, setIsLoading] = useState(true);
  const [loadingText, setLoadingText] = useState("creating player");
  const [isPlaying, setIsPlaying] = useState(false);
  const [board, setBoard] = useState([
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
  ]);
  const [opponent, setOpponent] = useState(null);
  const [isTurn, setIsTurn] = useState(false);
  const [isOver, setIsOver] = useState(false);
  const [isWinner, setIsWinner] = useState(null);
  const [isDraw, setIsDraw] = useState(null);
  const [opponentLeft, setOpponentLeft] = useState(false);

  useEffect(() => {
    socket.on("server_playerCreated", (data) => {
      socket.emit("client_startMatchmaking");
      setLoadingText("starting matchmaking");
    });
  });

  useEffect(() => {
    socket.on("server_gameStart", (data) => {
      setLoadingText("starting game");
      setIsLoading(false);
      setIsPlaying(true);
      setOpponent(data.opponent);
      setIsTurn(data.isTurn);
      console.log(data);
    });
  });

  useEffect(() => {
    socket.on("server_gameUpdate", (data) => {
      setBoard(data.board);
      setIsTurn(data.isTurn);

      console.log(data);
    });
  });

  useEffect(() => {
    socket.on("server_opponentDisconnected", (data) => {
      console.log("opponent disconnected");
      setIsPlaying(false);
      setIsOver(true);
      setIsWinner(true);
      setOpponentLeft(true);
    });
  }, [socket, opponent]);

  useEffect(() => {
    socket.on("server_gameOver", (data) => {
      console.log(data);
      setIsPlaying(false);
      setIsOver(true);
      setBoard(data.board);
      setIsDraw(data.isDraw);
      setIsWinner(data.isWinner);
    });
  });

  function handleMove(event) {
    if (!isTurn) {
      return;
    }

    const index = event.target.id;

    if (board[index] !== null) {
      return;
    }

    setBoard((prevField) => {
      const newField = [...prevField];
      newField[index] = 0;
      return newField;
    });
    setIsTurn(false);

    socket.emit("client_move", { index });
  }

  return (
    <div className='game-container'>
      {isLoading && (
        <div className='loading-container'>
          <div className='loader'></div>
          <p>{loadingText}</p>
        </div>
      )}
      {isPlaying && (
        <div className='game-playContainer'>
          <div className='ttt-container'>
            {board.map((val, index) => {
              return (
                <div
                  className={`ttt-item ${
                    val === null ? "ttt-item-empty" : ""
                  } ${val === 0 ? "ttt-item-O" : "ttt-item-X"}`}
                  id={index}
                  onClick={handleMove}
                >
                  <p className='ttt-item-textContainer'>
                    {val === 0 ? "O" : val === 1 ? "X" : ""}
                  </p>
                </div>
              );
            })}
          </div>
          <div className='game-infoContainer'>
            <p>You: {username}</p>
            <p>Opponent: {opponent}</p>
            {isTurn ? (
              <p className='game-yourTurn'>Your turn</p>
            ) : (
              <p className='game-opponentTurn'>Opponent's turn</p>
            )}
          </div>
        </div>
      )}
      {isOver && (
        <div className='game-endcard-container'>
          <h1 className='game-endcard-title'>
            {isDraw
              ? "It's a draw"
              : isWinner
              ? "You won!"
              : `${opponent} won!`}
          </h1>
          {opponentLeft && <p>{opponent} left</p>}
        </div>
      )}
    </div>
  );
}

export default Game;

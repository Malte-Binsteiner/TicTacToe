import { useState, useEffect } from "react";
import io from "socket.io-client";

import Game from "./components/Game.js";
import "./App.css";

const socket = io.connect("http://localhost:4000");

function App() {
  const [socketID, setSocketID] = useState(null);
  const [playersOnline, setPlayersOnline] = useState(null);
  const [username, setUsername] = useState("");
  const [started, setStarted] = useState(false);

  useEffect(() => {
    socket.on("connect", () => {
      setSocketID(socket.id);
    });
  }, []);

  useEffect(() => {
    socket.on("server_globalInfo", (data) => {
      setPlayersOnline(data.playersOnline);
    });
  }, []);

  function handleInput(event) {
    setUsername(event.target.value);
  }

  function handleStart() {
    if (username === "") {
      return;
    }
    setStarted(true);

    socket.emit("client_createPlayer", { username });
  }

  return (
    <div className='App'>
      {started ? (
        <Game socket={socket} username={username} />
      ) : (
        <div className='startGame-container'>
          <div className='inputGroup'>
            <label htmlFor='username'>Name</label>
            <input
              type='text'
              placeholder='Player123'
              id='username'
              value={username}
              onChange={handleInput}
            />
          </div>
          <button onClick={handleStart}>Start Game</button>
        </div>
      )}
      {socketID ? (
        <div className='socket-container '>
          <p className='socket-clientID'>Client: {socketID}</p>
        </div>
      ) : (
        <div className='socket-container'>
          <p className='socket-message'>Connection Error (Timeout)</p>
        </div>
      )}
      {
        <div className='serverInfo-container'>
          <p className='serverInfo-playersOnline'>Online: {playersOnline}</p>
        </div>
      }
    </div>
  );
}

export default App;

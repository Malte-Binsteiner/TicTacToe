import PlayerService from "../services/playerService.js";

class SocketEmitter {
  static startServerGlobalInfoSender(io) {
    try {
      setInterval(async () => {
        const playersOnline = await PlayerService.getOnlinePlayerCount();
        io.emit("server_globalInfo", { playersOnline });
      }, 1000);
    } catch (err) {
      console.error(err);
    }
  }

  static playerCreated(io, socketID) {
    io.to(socketID).emit("server_playerCreated");
  }

  static gameStart(io, startGameEmitData) {
    for (let i = 0; i < startGameEmitData.players.length; i++) {
      io.to(startGameEmitData.players[i].clientID).emit("server_gameStart", {
        opponent: startGameEmitData.players[i === 0 ? 1 : 0].username,
        isTurn: startGameEmitData.beginner === i,
      });
    }
  }

  static gameUpdate(io, updateEmitData) {
    for (let i = 0; i < updateEmitData.players.length; i++) {
      io.to(updateEmitData.players[i].clientID).emit("server_gameUpdate", {
        board: updateEmitData.board.map((cell) => {
          return cell === null ? null : i === 0 ? cell : cell === 0 ? 1 : 0;
        }),
        isTurn: updateEmitData.isTurn === i,
      });
    }
  }

  static opponentDisconnected(io, remainingPlayerClientID) {
    io.to(remainingPlayerClientID).emit("server_opponentDisconnected");
  }

  static gameOver(io, gameOverEmitData) {
    for (let i = 0; i < gameOverEmitData.players.length; i++) {
      io.to(gameOverEmitData.players[i].clientID).emit("server_gameOver", {
        board: gameOverEmitData.board,
        isWinner: i === gameOverEmitData.winner,
        isDraw: gameOverEmitData.draw,
      });
    }
  }

  static error(io, socketID) {
    io.to(socketID).emit("server_error");
  }
}

export default SocketEmitter;
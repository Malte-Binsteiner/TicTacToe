class PlayerController {
  static async createPlayer(io, socket, data) {
    try {
      const player = await PlayerService.createPlayer(data.username, socket.id);
      SocketEmitter.playerCreated(io, socket.id, player);
    } catch (err) {
      console.error(err);
      SocketEmitter.error(io, socket.id, err.message);
    }
  }

  static async disconnect(io, socket) {
    try {
      const playerID = await PlayerService.deletePlayerByClientID(socket.id);

      if (!playerID) {
        console.log("Player not found");
        return;
      }

      const { gameStopped, game } = await GameService.endGameByPlayerID(
        playerID
      );

      if (gameStopped) {
        const remainingPlayerClientID = await GameService.getRemainingPlayer(
          game,
          playerID
        );
        SocketEmitter.opponentDisconnected(io, remainingPlayerClientID);
      } else {
        await GameService.updateGameStatus(game, "waiting");
      }
    } catch (err) {
      console.error(err);
      SocketEmitter.error(io, socket.id, err.message);
    }
  }
}

import GameService from "../services/gameService.js";
import PlayerService from "../services/playerService.js";
import SocketEmitter from "../socket/socketEmitter.js";

export default PlayerController;

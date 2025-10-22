import PlayerService from "../services/playerService.js";
import GameService from "../services/gameService.js";
import SocketEmitter from "../socket/socketEmitter.js";

class GameController {
  static async startMatchmaking(io, socket, data) {
    try {
      const playerID = (await PlayerService.getPlayerByClientID(socket.id))._id;
      let game =
        (await GameService.findGameAndJoin(playerID)) ||
        (await GameService.createGameAndJoin(playerID));

      if (game.full) {
        const startedGame = await GameService.start(game);

        const startGameEmitData = await GameService.getStartEmitData(
          startedGame
        );

        SocketEmitter.gameStart(io, startGameEmitData);
      }
    } catch (err) {
      console.error(err);
      SocketEmitter.error(io, socket.id);
    }
  }

  static async move(io, socket, data) {
    try {
      const { index } = data;
      const playerID = (await PlayerService.getPlayerByClientID(socket.id))._id;
      const game = await GameService.getRunningGameByPlayerID(playerID);

      if (!GameService.validateMove(game, playerID, index)) {
        console.log("Invalid move");
        //TODO: Disconnect player
        return;
      }

      const updatedGame = await GameService.registerMove(game, playerID, index);
      const board = GameService.renderBoard(updatedGame);

      const gameOverEmitData = await GameService.getGameOverEmitData(
        game,
        board
      );

      if (gameOverEmitData) {
        SocketEmitter.gameOver(io, gameOverEmitData);
        return;
      }

      const updateEmitData = await GameService.getUpdateEmitData(
        updatedGame,
        board
      );

      SocketEmitter.gameUpdate(io, updateEmitData);
    } catch (err) {
      console.error(err);
      SocketEmitter.error(io, socket.id);
    }
  }
}

export default GameController;

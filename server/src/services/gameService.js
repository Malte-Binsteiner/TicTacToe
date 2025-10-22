import Game from "../schemas/game.js";
import Player from "../schemas/player.js";
import PlayerService from "./playerService.js";

class GameService {
  static async createGameAndJoin(playerID) {
    try {
      const game = await Game.create({ players: [playerID] });
      return game;
    } catch (err) {
      throw err;
    }
  }

  static async findGameAndJoin(playerID) {
    try {
      const game = await Game.findOne({ state: 0, public: true });
      if (game) {
        game.addPlayer(playerID);
        await game.save();
        return game;
      }

      return null;
    } catch (err) {
      throw err;
    }
  }

  static async start(game) {
    try {
      game.start();
      await game.save();
      return game;
    } catch (err) {
      throw err;
    }
  }

  static async getStartEmitData(game) {
    const players = await PlayerService.getPlayerArrayByIDArray(game.players);

    return {
      players,
      beginner: game.beginner,
    };
  }

  static async getUpdateEmitData(game, board) {
    const players = await PlayerService.getPlayerArrayByIDArray(game.players);

    const isTurn = game.moves[game.moves.length - 1].player === 0 ? 1 : 0;

    return {
      players,
      board,
      isTurn,
    };
  }

  static async getRunningGameByPlayerID(playerID) {
    try {
      const game = await Game.findOne({ players: playerID, state: 1 });
      return game;
    } catch (err) {
      throw err;
    }
  }

  static validateMove(game, playerID, index) {
    try {
      if (
        game.moves.filter((move) => (move.index === index).length).length !== 0
      ) {
        console.log("Index already taken");
        return false;
      }

      if (
        game.moves.length === 0 &&
        game.players[game.beginner].toString() !== playerID.toString()
      ) {
        console.log("not the beginner");
        return false;
      }

      if (
        game.moves.length > 0 &&
        game.players[game.moves[game.moves.length - 1].player].toString() ===
          playerID.toString()
      ) {
        console.log("Not your turn");
        return false;
      }

      return true;
    } catch (err) {
      throw err;
    }
  }

  static async registerMove(game, playerID, index) {
    try {
      game.moves.push({ player: game.players.indexOf(playerID), index });
      await game.save();
      return game;
    } catch (err) {
      throw err;
    }
  }

  static renderBoard(game) {
    const board = new Array(9).fill(null);

    game.moves.forEach((move) => {
      board[move.index] = move.player;
    });

    return board;
  }

  static async getGameOverEmitData(game, board) {
    let winner = null;
    let draw = null;

    //vertical
    for (let i = 0; i < 3; i++) {
      if (
        board[i] === board[i + 3] &&
        board[i] === board[i + 6] &&
        board[i] !== null
      ) {
        winner = board[i];
      }
    }

    //horizontal
    for (let i = 0; i < 7; i += 3) {
      if (
        board[i] === board[i + 1] &&
        board[i] === board[i + 2] &&
        board[i] !== null
      ) {
        winner = board[i];
      }
    }

    //diagonally
    if (
      (board[0] === board[4] && board[0] === board[8] && board[0] !== null) ||
      (board[2] === board[4] && board[2] === board[6] && board[2] !== null)
    ) {
      winner = board[4];
    }

    //draw
    if (board.filter((cell) => cell === null).length === 0) {
      draw = true;
    }

    if (winner === null && draw === null) {
      return false;
    }

    const players = await PlayerService.getPlayerArrayByIDArray(game.players);

    return {
      board,
      players,
      winner,
      draw,
    };
  }

  static async endGameByPlayerID(playerID) {

    try {
      const game = await Game.findOne({ players: playerID, state: 1 });
      if (game) {
        game.state = 2;
        game.winner = game.players.indexOf(playerID) === 0 ? 1 : 0;
        game.save();
        return { gameStopped: true, game };
      }
      return { gameStopped: false, game };
    } catch (err) {
      throw err;
    }
  }

  static async getRemainingPlayer(game, playerID) {
    const remainingPlayerID = game.players.filter(
      (player) => player._id.toString() !== playerID.toString()
    )[0];

    const remainingPlayer = await PlayerService.getPlayerByID(
      remainingPlayerID
    );

    return remainingPlayer.clientID;
  }
}

export default GameService;

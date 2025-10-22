import Player from "../schemas/player.js";

class PlayerService {
  static async getOnlinePlayerCount() {
    try {
      return await Player.countDocuments({});
    } catch (err) {
      throw err;
    }
  }

  static async createPlayer(username, clientID) {
    try {
      const player = await Player.create({ username, clientID });
      return player._id;
    } catch (err) {
      throw err;
    }
  }
  static async getPlayerByClientID(clientID) {
    try {
      const player = await Player.findOne({ clientID });
      return player;
    } catch (err) {
      throw err;
    }
  }

  static async getPlayerByID(playerID) {
    try {
      const player = Player.findOne({ _id: playerID });
      return player;
    } catch {
      throw err;
    }
  }

  static async getPlayerArrayByIDArray(playerIDArray) {
    const players = (
      await Player.find({
        _id: { $in: playerIDArray },
      })
    ).map((player) => {
      return {
        clientID: player.clientID,
        username: player.username,
      };
    });

    return players;
  }

  static async deletePlayerByClientID(clientID) {
    try {
      const playerID = (await Player.findOne({ clientID }))._id;
      if (playerID) {
        await Player.deleteOne({ _id: playerID });
      }

      return playerID;
    } catch (err) {
      throw err;
    }
  }
}

export default PlayerService;

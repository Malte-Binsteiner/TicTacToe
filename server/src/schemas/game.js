import mongoose from "mongoose";

const GameSchema = new mongoose.Schema(
  {
    players: {
      type: [mongoose.Types.ObjectId],
      ref: "Player",
      maxLength: 2,
    },
    full: {
      type: Boolean,
      default: false,
    },
    beginner: {
      type: Number,
      default: Math.floor(Math.random() * 2),
    },
    moves: {
      type: [Object],
      default: [],
    },
    winner: {
      type: Number,
      default: null,
    },
    state: {
      type: Number,
      default: 0, //0 not started, 1 started, 2 finished
    },
    public: {
      type: Boolean,
      default: true,
    },
    joinID: {
      type: String,
    },
  },
  { timestamps: true }
);

GameSchema.methods.addPlayer = function (playerID) {
  if (this.players.length < 2) {
    this.players.push(playerID);
    this.full = true;
  }
};

GameSchema.methods.start = function () {
  this.state = 1;
};

GameSchema.methods.move = function (playerID, index) {
  this.moves.push({ playerID, index });
}

const Game = mongoose.model("Game", GameSchema);

export default Game;

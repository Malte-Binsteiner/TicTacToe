import mongoose from "mongoose";

const PlayerSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
  },
  clientID: {
    type: String,
    required: true,
  },
}, {timestamps: true});

const Player = mongoose.model("Player", PlayerSchema);

export default Player;

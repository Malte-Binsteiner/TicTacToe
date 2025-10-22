import PlayerController from "../controllers/playerController.js";
import GameController from "../controllers/gameController.js";

function socketHandler(io) {
  io.on("connection", (socket) => {
    console.log(socket.id + " connected");

    socket.on("client_createPlayer", (data) => {
      console.log(socket.id + " client_createPlayer");
      PlayerController.createPlayer(io, socket, data);
    });

    socket.on("client_startMatchmaking", (data) => {
      console.log(socket.id + " client_startMatchmaking");
      GameController.startMatchmaking(io, socket, data);
    });

    socket.on("client_move", (data) => {
      console.log(socket.id + " client_move");
      GameController.move(io, socket, data);
    });

    socket.on("disconnect", () => {
      console.log(socket.id + " disconnected");
      PlayerController.disconnect(io, socket);
    });
  });
}
export default socketHandler;

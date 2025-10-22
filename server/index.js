import dotenv from "dotenv";
dotenv.config({ path: "../.env" });

import express from "express";
import http from "http";
import { Server } from "socket.io";
import cors from "cors";

import Database from "./config/database.js";
import socketHandler from "./src/socket/socketHandler.js";
import SocketEmitter from "./src/socket/socketEmitter.js";

await Database.connect();

const app = express();

app.use(cors());

const server = http.createServer(app);
const { PORT } = process.env;

const io = new Server(server, {
  cors: {
    origin: "http://localhost:3000",
    methods: ["GET", "POST"],
  },
  pingInterval: 1000,
  pingTimeout: 5000,
});

socketHandler(io);
SocketEmitter.startServerGlobalInfoSender(io);

server.listen(PORT, () => {
  console.log(`Server running on PORT: ${PORT}`);
});

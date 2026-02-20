const {Server} = require("socket.io")
const http = require("http");
const express = require("express");

const app = express();
const server = http.createServer(app);

console.log("[Socket.IO] Initializing...");

const io = new Server(server, {
   cors: {
      origin: process.env.NODE_ENV === 'production'
         ? "https://nith-in-ovate.onrender.com"
         : "http://localhost:3000",
      credentials: true,
      methods: ["GET", "POST"],
   },
   transports: ["websocket", "polling"],
});

console.log(`[Socket.IO] CORS configured for: ${process.env.NODE_ENV === 'production' ? 'PRODUCTION' : 'DEVELOPMENT'}`);
console.log("[Socket.IO] Transports enabled: websocket, polling");
console.log("[Socket.IO] ⏳ Waiting for connections...");

function getReceiverSocketId (userId){
   return userSocketMap[userId];
}

const userSocketMap = {};

io.on("connection", (socket) => {
   console.log("[Socket.IO] ✅ Device connected:", socket.id);
   console.log("[Socket.IO] Connected devices:", Object.keys(userSocketMap).length + 1);

   const userId = socket.handshake.query.userId;
   console.log("[Socket.IO] User ID from query:", userId);
   
   if (userId) {
      userSocketMap[userId] = socket.id;
      console.log("[Socket.IO] User mapped:", userId, "→", socket.id);
   }

   io.emit("getOnlineUsers", Object.keys(userSocketMap));

   socket.on("disconnect", () => {
      console.log("[Socket.IO] ❌ Device disconnected:", socket.id);
      delete userSocketMap[userId];
      io.emit("getOnlineUsers", Object.keys(userSocketMap));
   });

   socket.on("error", (error) => {
      console.log("[Socket.IO] ⚠️  Socket error:", error);
   });
});

io.on("connect_error", (error) => {
   console.log("[Socket.IO] ⚠️  Connection error:", error.message);
});

module.exports = { io, app, server, getReceiverSocketId};

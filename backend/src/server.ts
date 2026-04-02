import { createServer } from "node:http";
import { Server } from "socket.io";
import { env } from "./config/env.js";
import { app } from "./app.js";

const httpServer = createServer(app);
const io = new Server(httpServer, {
  cors: {
    origin: env.APP_URL
  }
});

io.on("connection", (socket) => {
  socket.on("chat:join", (room) => socket.join(room));
  socket.on("chat:message", ({ room, message, sender }) => {
    io.to(room).emit("chat:message", {
      id: Date.now().toString(),
      message,
      sender,
      createdAt: new Date().toISOString()
    });
  });
});

httpServer.listen(env.PORT, () => {
  console.info(`Backend listening on http://localhost:${env.PORT}`);
});


const { Server } = require("socket.io");
const io = new Server(3000, {
  cors: { origin: "*" }
});

io.on("connection", (socket) => {
  console.log("✅ New device connected");

  socket.on("ring", () => {
    console.log("🔔 Ring received, sending to others...");
    socket.broadcast.emit("ring");
  });
});

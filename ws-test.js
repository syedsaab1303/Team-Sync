// ws-test.js
const { io } = require("socket.io-client");

// Backend WebSocket URL (change if needed)
const socket = io("http://localhost:3000", {
  query: { userId: "user-123" },
  transports: ["websocket"],
});

socket.on("connect", () => {
  console.log("Connected with id:", socket.id);

 // Server ko batayein ki user kis task pe dekh raha hai
  socket.emit("userViewingTask", { userId: "user-123", taskId: 1 });

  // Example: Listen for all relevant events
  socket.on("onlineUsers", (users) => {
    console.log("Online Users:", users);
  });

    // Task specific viewing users event suno
  socket.on("usersViewingTask_1", (users) => {
    console.log("Users viewing task 1:", users);
  });

  socket.on("taskCreated", (task) => {
    console.log("Task Created:", task);
  });

  socket.on("taskUpdated", (task) => {
    console.log("Task Updated:", task);
  });

  socket.on("taskDeleted", (id) => {
    console.log("Task Deleted, ID:", id);
  });

  socket.on("commentAdded", (comment) => {
    console.log("Comment Added:", comment);
  });

  socket.on("notificationToUser_user-123", (notif) => {
    console.log("Notification:", notif);
  });

  // Send a test event to WebSocket server
  socket.emit("taskUpdated", { test: "Hello from test client" });
});

socket.on("disconnect", () => {
  console.log("Disconnected from server");
});


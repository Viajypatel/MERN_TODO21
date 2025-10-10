const express=require("express");
const dbConnect=require("./config/database");
const app=express();
const { createServer } = require("http");
const { Server } = require("socket.io");
const cors = require("cors");
require("dotenv").config();
const httpServer = createServer(app);
const io = new Server(httpServer, {
  cors: {
    origin: "http://localhost:5173", // your Vite frontend
    methods: ["GET", "POST"]
  }
});


const authRoutes = require("./routes/authRoutes");
const todoRoutes = require("./routes/todoRoutes");
const employeeRoutes=require("./routes/employeeRoutes.js");
const leaveRoutes=require("./routes/leaveRoutes.js");
const PORT=process.env.PORT;
const assignmentRoutes = require("./routes/assignmentRoutes");//Assginement
// const allowedOrigins = [
//   "http://localhost:5173", 
//   "https://mern-todo-21-ui.vercel.app"
// ];

app.use(cors({
  origin:"*",
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"]
}));
 
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/todos", todoRoutes);
app.use("/api/employees", employeeRoutes); // HR side
app.use("/api/leaves", leaveRoutes);

app.use("/api/assignments", assignmentRoutes);//Assignement
app.get("/",(req,res)=>{
    res.send("hi from serverj888688");
})

dbConnect();

const socketRooms = {};

io.on("connection", (socket) => {
  console.log("Client connected:", socket.id);

  // Join a room
  socket.on("joinRoom", (roomName) => {
    socket.join(roomName);
    console.log(`${socket.id} joined room ${roomName}`);
    
    // Mark that this socket joined this room
    if (!socketRooms[socket.id]) socketRooms[socket.id] = new Set();
    socketRooms[socket.id].add(roomName);

    // Notify the room
    io.to(roomName).emit("receiveRoomMessage", `User ${socket.id} joined the room`);
  });

  // Send message to room
  socket.on("sendRoomMessage", ({ room1, message }) => {
    // Check if socket joined the room
    if (!socketRooms[socket.id] || !socketRooms[socket.id].has(room1)) {
      socket.emit("receiveRoomMessage", "You must join the room first!");
      return;
    }

    console.log(`Message in ${room1}: ${message}`);

    // Send to everyone in the room including sender
    io.to(room1).emit("receiveRoomMessage", `${socket.id}: ${message}`);
  });

  socket.on("disconnect", () => {
    console.log("Client disconnected:", socket.id);
    delete socketRooms[socket.id];
  });
});

httpServer.listen(PORT,()=>{
    console.log(`Server is running on Port  ${PORT}`);
})
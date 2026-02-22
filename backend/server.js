import dotenv from "dotenv";
dotenv.config({ path: "./.env" });

import express from "express";
import http from "http";
import cors from "cors";
import mongoose from "mongoose";
import { Server } from "socket.io";

import authRoutes from "./routes/authRoutes.js";

console.log("ENV FILE LOADED");
console.log("MONGO_URI =", process.env.MONGO_URI);

const app = express();
const server = http.createServer(app);

/* =======================
   🔥 CORS — MUST BE FIRST
   ======================= */
app.use(
  cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

/* 🔥 HANDLE PREFLIGHT */
app.options("*", cors());

/* 🔥 BODY PARSER */
app.use(express.json());

/* 🔥 ROUTES */
app.use("/api/auth", authRoutes);

/* 🔥 SOCKET.IO */
const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173",
    methods: ["GET", "POST"],
  },
});

io.on("connection", (socket) => {
  console.log("Socket connected:", socket.id);

  socket.on("join_project", (projectId) => {
    socket.join(projectId);
  });

  socket.on("send_message", (data) => {
    io.to(data.projectId).emit("receive_message", data);
  });
});

/* 🔥 MONGODB */
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log("Mongo Error:", err));

/* 🔥 START SERVER */
const PORT = 5000;
server.listen(PORT, () => {
  console.log(`Server with Sockets running on port ${PORT}`);
});

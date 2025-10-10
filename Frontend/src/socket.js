// src/socket.js
import { io } from "socket.io-client";

const URL = "http://localhost:5000"; // your backend server
export const socket = io(URL, {
  withCredentials: true,
  transports: ["websocket"], // ensures fast real-time connection
});

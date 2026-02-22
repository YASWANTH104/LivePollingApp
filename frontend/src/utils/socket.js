import { io } from "socket.io-client";

const backendUrl = import.meta.env.VITE_BACKEND_URI || "http://localhost:8000";

export const socket = io(backendUrl);

if (import.meta.env.DEV) {
  socket.on("connect_error", (err) => {
    console.error(`Socket connection failed (${backendUrl}):`, err.message);
  });
}

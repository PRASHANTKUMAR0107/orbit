import { io } from "socket.io-client";
import { store } from "../redux/store";
import { refreshUser } from "../redux/slices/authSlice";

const URL = process.env.NEXT_PUBLIC_SOCKET_URL || "http://localhost:4000";

let socket = null;
let registeredUserId = null;

export const initSocket = (userId) => {
  if (!userId) return console.warn("Socket init skipped: no userId");

  if (!socket) {
    socket = io(URL, {
      transports: ["websocket"],
      reconnection: true,
      reconnectionAttempts: 5,
      reconnectionDelay: 1000,
    });

    socket.on("connect", () => {
      console.log("Connected to socket:", socket.id);
      if (registeredUserId) socket.emit("register-user", registeredUserId);
    });

    socket.on("disconnect", (reason) => {
      console.log("Socket disconnected:", reason);
    });

    socket.on("permissions-updated", async () => {
      console.log("Permissions updated event received");
      try {
        await store.dispatch(refreshUser()).unwrap();
        console.log("Permissions refreshed successfully");
      } catch (err) {
        console.error("Failed to refresh user:", err);
      }
    });
  }

  if (userId !== registeredUserId) {
    registeredUserId = userId;
    socket.emit("register-user", userId);
    console.log("📨 Registered user on socket:", userId);
  }

  return socket;
};

export const getSocket = () => socket;


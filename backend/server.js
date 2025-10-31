import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import cookieParser from "cookie-parser";
import http from "http";
import { connectDB } from "./config/db.js";
import { errorHandler } from "./middleware/errorHandler.js";
import authRoutes from "./routes/auth.routes.js";
import usersRoutes from "./routes/users.routes.js";
import rolesRoutes from "./routes/roles.routes.js";
import permissionsRoutes from "./routes/permissions.routes.js";
import { socketSetup } from "./sockets/index.js";

dotenv.config();
const app = express();
const server = http.createServer(app);
const io = socketSetup(server);
app.set("io", io);

app.use(cors());
app.use(express.json());
app.use(cookieParser());

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/users", usersRoutes);
app.use("/api/roles", rolesRoutes);
app.use("/api/permissions", permissionsRoutes);

// for centralised error handling
app.use(errorHandler);

// Socket.io connection for real time updates
io.on("connection", (socket) => {

  console.log("Client connected:", socket.id);

    socket.on("register-user", (userId) => {
        if (userId) {
          socket.join(userId);
          console.log(`User ${userId} joined room`);
        }
    });
});
// DB
connectDB();

const PORT = process.env.PORT || 4000;
server.listen(PORT, () => console.log(`Server running on port ${PORT} ✨`));

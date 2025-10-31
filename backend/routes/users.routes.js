import express from "express";
import { getAllUsers, createUser, updateUser, deleteUser } from "../controllers/userController.js";
import { authMiddleware } from "../middleware/authMiddleware.js";
import { permissionMiddleware } from "../middleware/permissionMiddleware.js";

const router = express.Router();

router.use(authMiddleware);
router.get("/", permissionMiddleware("view:users"), getAllUsers);
router.post("/", permissionMiddleware("create:users"), createUser);
router.put("/:id", permissionMiddleware("edit:users"), updateUser);
router.delete("/:id", permissionMiddleware("delete:users"), deleteUser);

export default router;
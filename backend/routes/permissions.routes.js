import express from "express";
import {
  getAllPermissions,
  createPermission,
  updatePermission,
  deletePermission,
} from "../controllers/permissionController.js";
import { authMiddleware } from "../middleware/authMiddleware.js";
import { permissionMiddleware } from "../middleware/permissionMiddleware.js";

const router = express.Router();

router.use(authMiddleware);

router.get("/", permissionMiddleware("view:permissions"), getAllPermissions);
router.post("/", permissionMiddleware("create:permissions"), createPermission);
router.put("/:id", permissionMiddleware("edit:permissions"), updatePermission);
router.delete("/:id", permissionMiddleware("delete:permissions"), deletePermission);

export default router;

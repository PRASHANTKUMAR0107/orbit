import express from "express";
import {
  getAllRoles,
  createRole,
  updateRole,
  deleteRole,
} from "../controllers/roleController.js";
import { authMiddleware } from "../middleware/authMiddleware.js";
import { permissionMiddleware } from "../middleware/permissionMiddleware.js";

const router = express.Router();

router.use(authMiddleware);

router.get("/", permissionMiddleware("view:roles"), getAllRoles);
router.post("/", permissionMiddleware("create:roles"), createRole);
router.put("/:id", permissionMiddleware("edit:roles"), updateRole);
router.delete("/:id", permissionMiddleware("delete:roles"), deleteRole);

export default router;

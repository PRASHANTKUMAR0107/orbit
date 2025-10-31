import Role from "../models/role.js";
import User from "../models/user.js";

export const getAllRoles = async (req, res) => {
  const roles = await Role.find().populate("permissions");
  res.json(roles);
};

export const createRole = async (req, res) => {
  const role = await Role.create(req.body);
  res.status(201).json(role);
};

export const updateRole = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, permissions } = req.body;

    const role = await Role.findById(id);
    if (!role) return res.status(404).json({ message: "Role not found" });

    if (role.name === "Admin") {
      return res.status(400).json({ message: "Admin role cannot be edited" });
    }

    if (name) role.name = name;
    if (permissions) role.permissions = permissions;
    await role.save();

    const updated = await Role.findById(id).populate("permissions");

    const io = req.app.get("io");
    if (io) {
      const affectedUsers = await User.find({ roles: role._id }, "_id");
      affectedUsers.forEach((u) => {
        io.to(u._id.toString()).emit("permissions-updated");
      });
      console.log(`Emitted "permissions-updated" for ${affectedUsers.length} users of role ${role.name}`);
    }

    res.json({ message: "Role updated successfully", role: updated });
  } catch (err) {
    console.error("Error updating role:", err);
    res.status(500).json({ message: err.message });
  }
};

export const deleteRole = async (req, res) => {
  try {
    const { id } = req.params;
    const role = await Role.findById(id);
    if (!role) return res.status(404).json({ message: "Role not found" });

    if (role.name === "Admin") {
      return res.status(400).json({ message: "Admin role cannot be deleted" });
    }

    const io = req.app.get("io");
    const affectedUsers = await User.find({ roles: role._id }, "_id");

    await role.deleteOne();

    if (io && affectedUsers.length > 0) {
      affectedUsers.forEach((u) =>
        io.to(u._id.toString()).emit("permissions-updated")
      );
      console.log(`Emitted "permissions-updated" to ${affectedUsers.length} users after role deletion`);
    }

    res.json({ message: "Role deleted successfully" });
  } catch (err) {
    console.error("Error deleting role:", err);
    res.status(500).json({ message: err.message });
  }
};

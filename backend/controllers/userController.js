import bcrypt from "bcryptjs";
import User from "../models/user.js";
import Role from "../models/role.js";

export const getAllUsers = async (req, res) => {
    const users = await User.find().populate("roles");
    res.json(users);
};

export const createUser = async (req, res) => {
  try {
    const { name, email, password, roles = [] } = req.body;

    if (!password) {
      return res.status(400).json({ message: "Password is required" });
    }

    const existing = await User.findOne({ email });
    if (existing) {
      return res.status(400).json({ message: "User already exists" });
    }

    const hashed = await bcrypt.hash(password, 10);
    let assignedRoles = [];

    if (roles.length > 0) {
      const foundRoles = await Role.find({ _id: { $in: roles } });
      if (foundRoles.length !== roles.length) {
        return res.status(400).json({ message: "One or more roles are invalid" });
      }
      assignedRoles = foundRoles.map((r) => r._id);
    } else {
      let defaultRole = await Role.findOne({ name: "User" });
      if (!defaultRole) {
        return res.status(400).json({
          message: "Default role 'User' not found. Please run seedUserRole.js first.",
        });
      }
      assignedRoles = [defaultRole._id];
    }

    const user = await User.create({
      name,
      email,
      passwordHash: hashed,
      roles: assignedRoles,
      isAdmin: false,
    });

    const populatedUser = await User.findById(user._id).populate("roles", "name");
    res.status(201).json({
      message: "User created successfully",
      user: populatedUser,
    });
  } catch (err) {
    console.error("Error creating user:", err);
    res.status(500).json({ message: err.message });
  }
};

// export const updateUser = async (req, res) => {
//   try {
//     const { id } = req.params;
//     const { name, email, password, roles = [] } = req.body;

//     const user = await User.findById(id);
//     if (!user) return res.status(404).json({ message: "User not found" });

//     if (name) user.name = name;
//     if (email) user.email = email;

//     if (password && password.trim() !== "") {
//       user.passwordHash = await bcrypt.hash(password, 10);
//     }

//     if (roles.length > 0) {
//       const foundRoles = await Role.find({ _id: { $in: roles } });
//       if (foundRoles.length !== roles.length) {
//         return res.status(400).json({ message: "One or more roles are invalid" });
//       }
//       user.roles = foundRoles.map((r) => r._id);
//     }

//     await user.save();
//     const updated = await User.findById(id).populate("roles", "name");

//     res.status(200).json({
//       message: "User updated successfully",
//       user: updated,
//     });
//   } catch (err) {
//     console.error("Error updating user:", err);
//     res.status(500).json({ message: err.message });
//   }
// };

export const updateUser = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email, password, roles = [] } = req.body;

    const user = await User.findById(id);
    if (!user) return res.status(404).json({ message: "User not found" });

    if (name) user.name = name;
    if (email) user.email = email;

    if (password && password.trim() !== "") {
      user.passwordHash = await bcrypt.hash(password, 10);
    }

    if (roles.length > 0) {
      const foundRoles = await Role.find({ _id: { $in: roles } });
      if (foundRoles.length !== roles.length) {
        return res.status(400).json({ message: "One or more roles are invalid" });
      }
      user.roles = foundRoles.map((r) => r._id);
    }

    await user.save();
    const updated = await User.findById(id).populate("roles", "name");

    const io = req.app.get("io");
    if (io) {
      io.to(user._id.toString()).emit("permissions-updated");
      console.log(`Sent "permissions-updated" event to user ${user._id}`);
    }

    res.status(200).json({
      message: "User updated successfully",
      user: updated,
    });
  } catch (err) {
    console.error("Error updating user:", err);
    res.status(500).json({ message: err.message });
  }
};


export const deleteUser = async (req, res) => {
    await User.findByIdAndDelete(req.params.id);
    res.json({ message: "User deleted" });
};
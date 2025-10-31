import { generateToken } from "../config/jwt.js";
import bcrypt from "bcryptjs";
import User from "../models/user.js";
import Role from "../models/role.js";
import Permission from "../models/permission.js";

export const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const existing = await User.findOne({ email });
    if (existing) {
      return res.status(400).json({ message: "User already exists" });
    }

    const hashed = await bcrypt.hash(password, 10);

    let defaultRole = await Role.findOne({ name: "User" });
    if (!defaultRole) {
      return res.status(400).json({
        message:
          "Default role 'User' not found. Please run seedUserRole.js first.",
      });
    }

    const user = await User.create({
      name,
      email,
      passwordHash: hashed,
      roles: [defaultRole._id],
      isAdmin: false,
    });

    res.status(201).json({
      message: "User registered successfully",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        roles: [defaultRole.name],
      },
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
};

// export const register = async (req, res) => {
//     try {
//         const { name, email, password } = req.body;
//         const existing = await User.findOne({ email });
//         if (existing) {
//             return res.status(400).json({ message: "User already exists" });
//         }

//         const hashed = await bcrypt.hash(password, 10);
//         const user = await User.create({ name, email, passwordHash: hashed });

//         res.status(201).json({ message: "User registered", user });

//     } catch (err) {
//         res.status(500).json({ message: err.message });
//     }
// };

export const login = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email }).populate({
            path: "roles",
            populate: { path: "permissions" },
        });

        if (!user) {
            return res.status(400).json({ message: "Invalid credentials" });
        }

        const valid = await bcrypt.compare(password, user.passwordHash);
        if (!valid) {
            return res.status(400).json({ message: "Invalid credentials" });
        }

        const token = generateToken({ id: user._id });

        res.json({
          token,
          user,
          permissions: getPermissions(user),
        });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// export const me = async (req, res) => {
//     res.json({
//         user: req.user,
//         permissions: getPermissions(req.user),
//     });
// };

export const getCurrentUser = async (req, res) => {
  try {
    const user = await User.findById(req.user.id)
      .populate({
        path: "roles",
        populate: { path: "permissions", model: "Permission" },
      })
      .lean();

    if (!user) return res.status(404).json({ message: "User not found" });

    const permissions = [
      ...new Set(user.roles.flatMap((r) => r.permissions.map((p) => p.name))),
    ];

    res.json({
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        roles: user.roles.map((r) => ({ _id: r._id, name: r.name })),
      },
      permissions,
    });
  } catch (err) {
    console.error("Error fetching current user:", err);
    res.status(500).json({ message: "Failed to fetch user" });
  }
};

function getPermissions(user) {
  const perms = new Set();
  user.roles.forEach((r) => r.permissions.forEach((p) => perms.add(p.name)));
  return Array.from(perms);
}
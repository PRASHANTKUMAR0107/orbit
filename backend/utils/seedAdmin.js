import mongoose from "mongoose";
import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import User from "../models/user.js";
import Role from "../models/role.js";
import Permission from "../models/permission.js";
import { connectDB } from "../config/db.js";

dotenv.config();

async function seedAdmin() {
  await connectDB();

  const basePermissions = [
    "view:users", "create:users", "edit:users", "delete:users",
    "view:roles", "create:roles", "edit:roles", "delete:roles",
    "view:permissions", "create:permissions", "edit:permissions", "delete:permissions",
    "view:analytics", "view:reports", "view:settings", "view:help",
  ];

  const permissionDocs = [];
  for (const name of basePermissions) {
    let p = await Permission.findOne({ name });
    if (!p) p = await Permission.create({ name, description: `Permission for ${name}` });
    permissionDocs.push(p);
  }

  let adminRole = await Role.findOne({ name: "Admin" });
  if (!adminRole) {
    adminRole = await Role.create({ name: "Admin", permissions: permissionDocs });
  }

  let admin = await User.findOne({ email: "admin@rbac.com" });
  if (!admin) {
    const hashed = await bcrypt.hash("Admin@123", 10);
    admin = await User.create({
      name: "Super Admin",
      email: "admin@rbac.com",
      passwordHash: hashed,
      roles: [adminRole._id],
      isAdmin: true,
    });
    console.log("✅ Admin user created:");
    console.log("Email: admin@rbac.com");
    console.log("Password: Admin@123");
  } else {
    console.log("✅ Admin already exists:", admin.email);
  }

  mongoose.connection.close();
}

seedAdmin().catch((err) => {
  console.error(err);
  mongoose.connection.close();
});

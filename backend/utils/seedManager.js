import mongoose from "mongoose";
import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import { connectDB } from "../config/db.js";
import User from "../models/user.js";
import Role from "../models/role.js";
import Permission from "../models/permission.js";

dotenv.config();

async function seedManager() {
  await connectDB();

  console.log("🌱 Starting Manager seeding...");

  // Get all permissions
  const allPermissions = await Permission.find({});
  if (allPermissions.length === 0) {
    console.log("⚠️ No permissions found. Run seedAdmin.js first to create them.");
    process.exit(1);
  }

  // Filter only 'view:' permissions
  const viewPermissions = allPermissions.filter((p) => p.name.startsWith("view:"));
  if (viewPermissions.length === 0) {
    console.log("⚠️ No view:* permissions found. Check your Permission collection.");
    process.exit(1);
  }

  // Create Manager role if not exists
  let managerRole = await Role.findOne({ name: "Manager" });
  if (!managerRole) {
    managerRole = await Role.create({
      name: "Manager",
      permissions: viewPermissions.map((p) => p._id),
    });
    console.log("✅ Manager role created with view-only permissions.");
  } else {
    console.log("ℹ️ Manager role already exists.");
  }

  // Create Manager user if not exists
  let manager = await User.findOne({ email: "manager@rbac.com" });
  if (!manager) {
    const hashed = await bcrypt.hash("Manager@123", 10);
    manager = await User.create({
      name: "Manager User",
      email: "manager@rbac.com",
      passwordHash: hashed,
      roles: [managerRole._id],
      isAdmin: false,
    });
    console.log("✅ Manager user created:");
    console.log("Email: manager@rbac.com");
    console.log("Password: Manager@123");
  } else {
    console.log("ℹ️ Manager user already exists.");
  }

  mongoose.connection.close();
  console.log("🌿 Seeding complete. DB connection closed.");
}

seedManager().catch((err) => {
  console.error("❌ Error seeding Manager:", err);
  mongoose.connection.close();
});

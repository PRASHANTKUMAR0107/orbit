import mongoose from "mongoose";
import dotenv from "dotenv";
import { connectDB } from "../config/db.js";
import Role from "../models/role.js";
import Permission from "../models/permission.js";

dotenv.config();

async function seedUserRole() {
  await connectDB();
  console.log("Seeding default User role...");

  const requiredPermissions = [
    "view:analytics",
    "view:reports",
    "view:settings",
    "view:help",
  ];

  const permissionDocs = [];
  for (const name of requiredPermissions) {
    let perm = await Permission.findOne({ name });
    if (!perm) {
      perm = await Permission.create({
        name,
        description: `Permission for ${name}`,
      });
      console.log(`Created permission: ${name}`);
    }
    permissionDocs.push(perm);
  }

  // Create role if not exists
  let userRole = await Role.findOne({ name: "User" });
  if (!userRole) {
    userRole = await Role.create({
      name: "User",
      permissions: permissionDocs.map((p) => p._id),
    });
    console.log("Created default role: User");
  } else {
    console.log("Role 'User' already exists.");
  }

  mongoose.connection.close();
  console.log("Done seeding User role.");
}

seedUserRole().catch((err) => {
  console.error("Error seeding User role:", err);
  mongoose.connection.close();
});

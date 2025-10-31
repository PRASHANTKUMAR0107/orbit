import Permission from "../models/permission.js";

export const getAllPermissions = async (req, res) => {
  try {
    const perms = await Permission.find();
    res.json(perms);
  } catch (err) {
    console.error("Error fetching permissions:", err);
    res.status(500).json({ message: "Error fetching permissions" });
  }
};

export const createPermission = async (req, res) => {
  try {
    const { name, description } = req.body;

    if (!name) return res.status(400).json({ message: "Permission name required" });

    const exists = await Permission.findOne({ name });
    if (exists) return res.status(400).json({ message: "Permission already exists" });

    const perm = await Permission.create({ name, description });
    res.status(201).json(perm);
  } catch (err) {
    console.error("Error creating permission:", err);
    res.status(500).json({ message: "Error creating permission" });
  }
};

export const updatePermission = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, description } = req.body;

    const perm = await Permission.findById(id);
    if (!perm) return res.status(404).json({ message: "Permission not found" });

    if (
      (perm.name.startsWith("view:") || perm.name.startsWith("create:")) &&
      perm.name !== name
    ) {
      return res.status(400).json({ message: "Cannot rename view/create permissions" });
    }

    perm.name = name || perm.name;
    perm.description = description ?? perm.description;

    await perm.save();

    res.json({ message: "Permission updated successfully", permission: perm });
  } catch (err) {
    console.error("Error updating permission:", err);
    res.status(500).json({ message: "Error updating permission" });
  }
};

export const deletePermission = async (req, res) => {
  try {
    const { id } = req.params;

    const perm = await Permission.findById(id);
    if (!perm) return res.status(404).json({ message: "Permission not found" });

    if (perm.name.startsWith("view:") || perm.name.startsWith("create:")) {
      return res
        .status(400)
        .json({ message: "Cannot delete view/create permissions" });
    }

    await perm.deleteOne();
    res.json({ message: "Permission deleted successfully" });
  } catch (err) {
    console.error("Error deleting permission:", err);
    res.status(500).json({ message: "Error deleting permission" });
  }
};

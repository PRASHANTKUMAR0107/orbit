"use client";

import { useState, useEffect } from "react";
import api from "../services/api";

export default function RoleEditor({ role, onClose, onSave }) {
  const [form, setForm] = useState({ name: "", permissions: [] });
  const [allPermissions, setAllPermissions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);

  const isEdit = Boolean(role?._id);

  useEffect(() => {
    fetchPermissions();
    if (role) {
      setForm({
        name: role.name,
        permissions: role.permissions?.map((p) => p._id || p) || [],
      });
    }
  }, [role]);

  const fetchPermissions = async () => {
    try {
      const res = await api.get("/permissions");
      setAllPermissions(res.data || []);
    } catch (err) {
      console.error("Error fetching permissions:", err);
    }
  };

  const handleTogglePermission = (permId) => {
    setForm((prev) => ({
      ...prev,
      permissions: prev.permissions.includes(permId)
        ? prev.permissions.filter((p) => p !== permId)
        : [...prev.permissions, permId],
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);

    try {
      if (isEdit) {
        await api.put(`/roles/${role._id}`, form);
        setMessage({ type: "success", text: "Role updated successfully ✅" });
      } else {
        await api.post("/roles", form);
        setMessage({ type: "success", text: "Role created successfully ✅" });
      }

      setTimeout(() => {
        onSave?.();
        onClose();
      }, 800);
    } catch (err) {
      console.error(err);
      setMessage({ type: "error", text: "Error saving role" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex justify-center items-center z-50 animate-fadeIn">
      <div className="bg-white w-full max-w-md mx-4 p-6 rounded-2xl shadow-xl border border-gray-100 transition-all duration-300">
        <h2 className="text-2xl font-semibold mb-4 text-gray-800">
          {isEdit ? "Edit Role" : "Add Role"}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5">

          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Role Name
            </label>
            <input
              name="name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Enter role name"
              className={`w-full p-2.5 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none transition ${
                role?.name === "Admin"
                  ? "bg-gray-100 text-gray-500 cursor-not-allowed"
                  : "bg-white"
              }`}
              required
              disabled={role?.name === "Admin"}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-600 mb-2">
              Permissions
            </label>
            <div className="flex flex-wrap gap-2 p-3 rounded-lg bg-gray-50 border border-gray-200 max-h-56 overflow-y-auto">
              {allPermissions.length > 0 ? (
                allPermissions.map((perm) => (
                  <label
                    key={perm._id}
                    className={`px-3 py-1.5 rounded-full text-sm font-medium cursor-pointer transition-all ${
                      form.permissions.includes(perm._id)
                        ? "bg-blue-600 text-white shadow-sm"
                        : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    } ${
                      role?.name === "Admin" && "opacity-60 cursor-not-allowed"
                    }`}
                  >
                    <input
                      type="checkbox"
                      className="hidden"
                      checked={form.permissions.includes(perm._id)}
                      onChange={() => handleTogglePermission(perm._id)}
                      disabled={role?.name === "Admin"}
                    />
                    {perm.name}
                  </label>
                ))
              ) : (
                <span className="text-gray-400 text-sm italic">
                  Loading permissions...
                </span>
              )}
            </div>
          </div>

          {message && (
            <div
              className={`p-2 text-sm rounded-md ${
                message.type === "success"
                  ? "bg-green-100 text-green-700"
                  : "bg-red-100 text-red-700"
              }`}
            >
              {message.text}
            </div>
          )}

          <div className="flex justify-end gap-3 pt-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 border rounded-lg text-gray-600 hover:bg-gray-100 transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 shadow-sm transition disabled:opacity-70"
            >
              {loading ? "Saving..." : "Save"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

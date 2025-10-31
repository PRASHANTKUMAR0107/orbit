"use client";

import { useState, useEffect } from "react";
import api from "../services/api";
import { ShieldCheck } from "lucide-react";

export default function PermissionEditor({ permission, onClose, onSave }) {
  const [form, setForm] = useState({ name: "", description: "" });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);

  const isEdit = Boolean(permission?._id);

  useEffect(() => {
    if (permission) {
      setForm({
        name: permission.name,
        description: permission.description || "",
      });
    }
  }, [permission]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);

    try {
      if (isEdit) {
        await api.put(`/permissions/${permission._id}`, form);
        setMessage({ type: "success", text: "Permission updated ✅" });
      } else {
        await api.post("/permissions", form);
        setMessage({ type: "success", text: "Permission created ✅" });
      }

      setTimeout(() => {
        onSave?.();
        onClose();
      }, 800);
    } catch (err) {
      console.error(err);
      setMessage({
        type: "error",
        text: err.response?.data?.message || "Error saving permission",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex justify-center items-center z-50">
      <div className="bg-white p-6 sm:p-7 rounded-2xl shadow-2xl w-[90%] max-w-md transition-all animate-fadeIn">

        <div className="flex items-center gap-2 mb-5">
          <div className="bg-blue-100 text-blue-700 p-2 rounded-lg">
            <ShieldCheck size={20} />
          </div>
          <h2 className="text-xl font-bold text-gray-800">
            {isEdit ? "Edit Permission" : "Add Permission"}
          </h2>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">

          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Permission Name
            </label>
            <input
              name="name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="e.g. view:users"
              className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none transition"
              required
              disabled={
                permission?.name?.startsWith("view:") ||
                permission?.name?.startsWith("create:")
              }
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Description
            </label>
            <textarea
              name="description"
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              placeholder="Short description of what this permission allows"
              className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none resize-none transition"
              rows={3}
            />
          </div>

          {message && (
            <div
              className={`text-sm p-2 rounded-lg transition ${
                message.type === "success"
                  ? "bg-green-100 text-green-700"
                  : "bg-red-100 text-red-700"
              }`}
            >
              {message.text}
            </div>
          )}

          <div className="flex justify-end gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-100 transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className={`px-5 py-2 rounded-lg text-white font-medium shadow transition
                ${loading
                  ? "bg-blue-400 cursor-not-allowed"
                  : "bg-blue-600 hover:bg-blue-700 hover:scale-[1.02]"
                }`}
            >
              {loading ? "Saving..." : "Save"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

"use client";

import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import api from "../services/api";
import { refreshUser } from "../redux/slices/authSlice";

export default function UserEditor({ user, onClose, onSave }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    roles: [],
  });
  const [roles, setRoles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);

  const dispatch = useDispatch();
  const currentUser = useSelector((s) => s.auth.user);
  const isEdit = Boolean(user?._id);

  useEffect(() => {
    fetchRoles();
    if (user) {
      setForm({
        name: user.name,
        email: user.email,
        password: "",
        roles: user.roles?.map((r) => r._id || r) || [],
      });
    }
  }, [user]);

  const fetchRoles = async () => {
    try {
      const res = await api.get("/roles");
      setRoles(res.data || []);
    } catch (err) {
      console.error("Error fetching roles:", err);
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleRoleToggle = (roleId) => {
    setForm((prev) => ({
      ...prev,
      roles: prev.roles.includes(roleId)
        ? prev.roles.filter((r) => r !== roleId)
        : [...prev.roles, roleId],
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);

    try {
      let res;
      if (isEdit) {
        res = await api.put(`/users/${user._id}`, form);
        setMessage({ type: "success", text: "User updated successfully ✅" });
      } else {
        res = await api.post("/users", form);
        setMessage({ type: "success", text: "User created successfully ✅" });
      }

      if (currentUser && user && currentUser._id === user._id) {
        await dispatch(refreshUser());
      }

      setTimeout(() => {
        onSave?.();
        onClose();
      }, 800);
    } catch (err) {
      const msg = err.response?.data?.message || "Error saving user";
      setMessage({ type: "error", text: msg });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-center items-center bg-black/50 backdrop-blur-sm px-4">
      <div className="relative w-full max-w-lg bg-white rounded-2xl shadow-xl overflow-hidden animate-fadeIn">

        <div className="px-6 py-4 flex justify-between items-center">
          <h2 className="text-lg font-semibold">
            {isEdit ? "Edit User" : "Add New User"}
          </h2>
          <button
            onClick={onClose}
            className="text-sm hover:text-gray-500 transition"
          >
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Full Name
            </label>
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Enter full name"
              className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-blue-500 outline-none transition"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email Address
            </label>
            <input
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Enter email"
              className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-blue-500 outline-none transition"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              {isEdit ? "New Password (optional)" : "Password"}
            </label>
            <input
              name="password"
              type="password"
              value={form.password}
              onChange={handleChange}
              placeholder={isEdit ? "Enter new password" : "Enter password"}
              className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-blue-500 outline-none transition"
              required={!isEdit}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Assign Roles
            </label>
            <div className="flex flex-wrap gap-2">
              {roles.map((role) => (
                <label
                  key={role._id}
                  className={`px-3 py-1 rounded-full text-sm border cursor-pointer select-none transition ${
                    form.roles.includes(role._id)
                      ? "bg-blue-600 text-white border-blue-600"
                      : "bg-gray-100 hover:bg-gray-200 border-gray-300 text-gray-700"
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={form.roles.includes(role._id)}
                    onChange={() => handleRoleToggle(role._id)}
                    className="hidden"
                  />
                  {role.name}
                </label>
              ))}
            </div>
          </div>

          {message && (
            <div
              className={`text-sm p-2.5 rounded-md ${
                message.type === "success"
                  ? "bg-green-100 text-green-700 border border-green-300"
                  : "bg-red-100 text-red-700 border border-red-300"
              }`}
            >
              {message.text}
            </div>
          )}

          <div className="flex justify-end gap-2 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-md border border-gray-300 text-gray-700 hover:bg-gray-100 transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-5 py-2 rounded-md bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-medium hover:opacity-90 transition disabled:opacity-60"
            >
              {loading ? "Saving..." : "Save"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

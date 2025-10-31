"use client";

import { useState } from "react";
import { Bell, Palette, Shield, Globe, Save, Sun, Moon } from "lucide-react";

export default function SettingsPage() {
  const [darkMode, setDarkMode] = useState(false);
  const [language, setLanguage] = useState("en");
  const [notifications, setNotifications] = useState({
    roleChanges: true,
    newUsers: true,
    systemAlerts: false,
  });

  const handleSave = () => {
    alert("✅ Settings saved successfully!");
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-6 text-gray-800">
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg p-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-6">Settings</h2>
        <p className="text-gray-500 mb-8">
          Customize your RBAC Dashboard preferences, notifications, and appearance.
        </p>

        <section className="mb-10">
          <div className="flex items-center gap-3 mb-4">
            <Bell className="text-blue-600" size={22} />
            <h3 className="text-xl font-semibold">Notifications</h3>
          </div>

          <div className="space-y-3">
            {[
              { key: "roleChanges", label: "Notify me when roles or permissions are updated" },
              { key: "newUsers", label: "Alert when a new user joins the platform" },
              { key: "systemAlerts", label: "System or server maintenance alerts" },
            ].map(({ key, label }) => (
              <label
                key={key}
                className="flex items-center justify-between bg-gray-100 p-4 rounded-xl shadow-sm hover:bg-gray-200 transition"
              >
                <span className="text-gray-700">{label}</span>
                <input
                  type="checkbox"
                  checked={notifications[key]}
                  onChange={() =>
                    setNotifications((prev) => ({ ...prev, [key]: !prev[key] }))
                  }
                  className="w-5 h-5 accent-blue-600 cursor-pointer"
                />
              </label>
            ))}
          </div>
        </section>

        <section className="mb-10 border-t pt-8">
          <div className="flex items-center gap-3 mb-4">
            <Globe className="text-green-600" size={22} />
            <h3 className="text-xl font-semibold">Language</h3>
          </div>

          <div className="flex items-center justify-between bg-gray-100 p-4 rounded-xl shadow-sm">
            <span className="text-gray-700">Dashboard Language</span>
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="border rounded-lg px-3 py-2 text-gray-700 bg-white focus:ring focus:ring-green-200"
            >
              <option value="en">English</option>
              <option value="hi">Hindi</option>
              <option value="es">Spanish</option>
              <option value="fr">French</option>
            </select>
          </div>
        </section>

        <section className="mb-10 border-t pt-8">
          <div className="flex items-center gap-3 mb-4">
            <Palette className="text-purple-600" size={22} />
            <h3 className="text-xl font-semibold">Appearance</h3>
          </div>

          <div className="flex items-center justify-between bg-gray-100 p-4 rounded-xl shadow-sm">
            <div>
              <p className="text-gray-700 font-medium">Theme Mode</p>
              <p className="text-gray-500 text-sm">
                Choose between light and dark mode for the dashboard.
              </p>
            </div>

            <button
              onClick={() => setDarkMode((prev) => !prev)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition ${
                darkMode
                  ? "bg-gray-800 text-white"
                  : "bg-white border text-gray-700 hover:bg-gray-100"
              }`}
            >
              {darkMode ? <Moon size={18} /> : <Sun size={18} />}
              {darkMode ? "Dark" : "Light"}
            </button>
          </div>
        </section>

        <section className="border-t pt-8">
          <div className="flex items-center gap-3 mb-4">
            <Shield className="text-red-600" size={22} />
            <h3 className="text-xl font-semibold">Security & Privacy</h3>
          </div>

          <p className="text-gray-600 text-sm mb-4">
            Control how your account interacts with sensitive data and manage session privacy.
          </p>

          <div className="flex justify-between items-center bg-gray-100 p-4 rounded-xl shadow-sm">
            <span className="text-gray-700">Auto logout after inactivity</span>
            <input type="checkbox" className="w-5 h-5 accent-red-500 cursor-pointer" />
          </div>
        </section>

        <div className="text-right mt-10">
          <button
            onClick={handleSave}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg font-medium shadow hover:bg-blue-700 transition"
          >
            <Save size={18} className="inline mr-2" />
            Save Settings
          </button>
        </div>
      </div>
    </div>
  );
}

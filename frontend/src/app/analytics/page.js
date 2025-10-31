"use client";

import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { Users, Shield, KeyRound, Activity } from "lucide-react";
import api from "../../services/api";

export default function AnalyticsPage() {
  const { permissions } = useSelector((s) => s.auth || {});
  const [stats, setStats] = useState({});
  const [loading, setLoading] = useState(true);

  const has = (perm) => permissions?.includes(perm);

  useEffect(() => {
    const fetchStats = async () => {
      setLoading(true);
      const data = {};

      try {
        const promises = [];

        if (has("view:users"))
          promises.push(api.get("/users").then((res) => (data.users = res.data)));
        if (has("view:roles"))
          promises.push(api.get("/roles").then((res) => (data.roles = res.data)));
        if (has("view:permissions"))
          promises.push(api.get("/permissions").then((res) => (data.permissions = res.data)));

        await Promise.all(promises);
        setStats({
          users: data.users?.length || 0,
          roles: data.roles?.length || 0,
          permissions: data.permissions?.length || 0,
        });
      } catch (err) {
        console.error("Error fetching analytics:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, [permissions]);

  if (loading)
    return (
      <div className="flex justify-center items-center min-h-screen text-gray-500">
        Loading analytics...
      </div>
    );

  const analytics = [
    has("view:users") && {
      title: "Total Users",
      value: stats.users,
      icon: Users,
      color: "bg-blue-100 text-blue-600",
    },
    has("view:roles") && {
      title: "Total Roles",
      value: stats.roles,
      icon: Shield,
      color: "bg-green-100 text-green-600",
    },
    has("view:permissions") && {
      title: "Total Permissions",
      value: stats.permissions,
      icon: KeyRound,
      color: "bg-yellow-100 text-yellow-600",
    },
  ].filter(Boolean);

  if (analytics.length === 0) {
    return (
      <div className="text-center text-gray-500 mt-16">
        You don’t have permission to view analytics data.
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-6">
      <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">
        Analytics Overview
      </h2>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
        {analytics.map(({ title, value, icon: Icon, color }) => (
          <div
            key={title}
            className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition transform hover:-translate-y-1"
          >
            <div className="flex items-center justify-between mb-3">
              <div className={`${color} p-3 rounded-lg`}>
                <Icon size={26} />
              </div>
              <span className="text-2xl font-bold text-gray-800">{value}</span>
            </div>
            <h3 className="text-lg font-semibold text-gray-700">{title}</h3>
          </div>
        ))}
      </div>

      {has("view:analytics") && (
        <div className="max-w-5xl mx-auto mt-12 bg-white p-6 rounded-2xl shadow text-gray-700">
          <h3 className="text-lg font-semibold flex items-center gap-2 mb-3">
            <Activity className="text-indigo-600" size={20} />
            System Information
          </h3>
          <ul className="text-sm space-y-1">
            <li>📦 Total Resources: {stats.users + stats.roles + stats.permissions}</li>
            <li>⚙️ API Status: Online</li>
          </ul>
        </div>
      )}
    </div>
  );
}


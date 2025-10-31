"use client";

import { BarChart3, PieChart, FileText, Activity } from "lucide-react";

export default function ReportsPage() {
  const reports = [
    {
      title: "User Activity Summary",
      desc: "Overview of user logins, permission updates, and role changes over time.",
      icon: Activity,
      color: "from-blue-500 to-indigo-500",
    },
    {
      title: "Role Distribution",
      desc: "Shows how many users belong to each role category in the system.",
      icon: PieChart,
      color: "from-green-500 to-emerald-500",
    },
    {
      title: "Access Trends",
      desc: "Analyzes permission usage and frequent access actions across all users.",
      icon: BarChart3,
      color: "from-purple-500 to-pink-500",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 py-12 px-6">

      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold text-gray-900">Reports Dashboard</h1>
        <p className="text-gray-600 mt-2 max-w-xl mx-auto">
          Explore detailed insights about users, roles, and permissions.  
          All reports are designed to help you monitor and optimize access control.
        </p>
      </div>

      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 max-w-7xl mx-auto">
        {reports.map(({ title, desc, icon: Icon, color }) => (
          <div
            key={title}
            className="relative bg-white overflow-hidden rounded-2xl shadow hover:shadow-lg transition-transform transform hover:-translate-y-1 group"
          >
            <div
              className={`absolute inset-0 bg-gradient-to-br ${color} opacity-10 group-hover:opacity-20 transition`}
            />
            <div className="relative p-6">
              <div
                className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${color} text-white mb-4 shadow-md`}
              >
                <Icon size={26} />
              </div>
              <h3 className="text-lg font-semibold mb-2">{title}</h3>
              <p className="text-sm text-gray-600 leading-relaxed">{desc}</p>
              <button className="mt-4 text-sm text-blue-600 font-semibold hover:underline">
                View Report →
              </button>
            </div>
          </div>
        ))}
      </div>

      <section className="mt-16 bg-white rounded-2xl shadow-md max-w-6xl mx-auto p-8 text-center">
        <h2 className="text-2xl font-semibold text-gray-800 mb-6">
          Visual Insights
        </h2>
        <div className="flex flex-col md:flex-row justify-center gap-6">
          <div className="flex-1 bg-gradient-to-br from-indigo-500/10 to-blue-500/10 rounded-xl p-6">
            <h3 className="text-gray-700 font-semibold mb-2">User Growth</h3>
            <div className="w-full h-32 bg-gradient-to-t from-indigo-400 to-transparent rounded-lg relative overflow-hidden">
              <div className="absolute bottom-0 left-0 w-1/6 bg-indigo-600 h-1/4 rounded-t"></div>
              <div className="absolute bottom-0 left-1/6 w-1/6 bg-indigo-500 h-2/4 rounded-t"></div>
              <div className="absolute bottom-0 left-2/6 w-1/6 bg-indigo-400 h-3/4 rounded-t"></div>
              <div className="absolute bottom-0 left-3/6 w-1/6 bg-indigo-500 h-4/5 rounded-t"></div>
              <div className="absolute bottom-0 left-4/6 w-1/6 bg-indigo-600 h-full rounded-t"></div>
              <div className="absolute bottom-0 left-5/6 w-1/6 bg-indigo-400 h-3/5 rounded-t"></div>
            </div>
          </div>

          <div className="flex-1 bg-gradient-to-br from-purple-500/10 to-pink-500/10 rounded-xl p-6">
            <h3 className="text-gray-700 font-semibold mb-2">Role Activity</h3>
            <div className="w-32 h-32 mx-auto relative">
              <div className="absolute inset-0 rounded-full border-[10px] border-gray-200"></div>
              <div className="absolute inset-0 rounded-full border-[10px] border-t-pink-500 border-l-purple-500 border-b-transparent border-r-transparent rotate-[30deg]"></div>
              <span className="absolute inset-0 flex items-center justify-center text-gray-700 font-semibold">
                72%
              </span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

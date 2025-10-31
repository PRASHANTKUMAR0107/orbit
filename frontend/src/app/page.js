"use client";

import { ShieldCheck, Lock, Users, BarChart3, KeyRound } from "lucide-react";
import Link from "next/link";
import { useSelector } from "react-redux";

export default function HomePage() {
  const { user } = useSelector((s) => s.auth || {});

  const features = [
    {
      icon: ShieldCheck,
      title: "Role-Based Access Control",
      desc: "Easily manage user roles and fine-grained permissions with a beautiful modern interface.",
      color: "bg-blue-500",
    },
    {
      icon: Lock,
      title: "Secure Authentication",
      desc: "Built with JWT-based authentication and protected routes for maximum security.",
      color: "bg-green-500",
    },
    {
      icon: Users,
      title: "User Management",
      desc: "Create, edit, and assign roles seamlessly — everything you need in one place.",
      color: "bg-purple-500",
    },
    {
      icon: KeyRound,
      title: "Granular Permissions",
      desc: "Control access down to the smallest details with fine-grained permissions.",
      color: "bg-orange-500",
    },
    {
      icon: BarChart3,
      title: "Real-Time Sync",
      desc: "Keep your dashboard always updated using Socket.io-powered live updates.",
      color: "bg-pink-500",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 text-gray-800">

      <section className="relative text-center py-20 px-6 bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-700 text-white overflow-hidden">

        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(255,255,255,0.15),transparent_60%)] pointer-events-none" />

        <div className="relative z-10">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4 leading-tight drop-shadow-md">
            Manage Access with{" "}
            <span className="text-yellow-300">Clarity & Control</span>
          </h1>

          <p className="text-lg md:text-xl max-w-2xl mx-auto mb-8 text-gray-100 leading-relaxed">
            A next-generation RBAC Dashboard built with <b>Next.js</b>, <b>Express</b>,
            <b> MongoDB</b>, and <b>Socket.io</b>. Manage users, roles, and permissions
            in real-time — with ease.
          </p>

          {!user && (
            <div className="flex justify-center flex-wrap gap-4">
              <Link
                href="/login"
                className="bg-white px-6 py-2 rounded-lg shadow-md hover:shadow-lg hover:scale-105 transition"
              >
                <span className="text-blue-700 font-semibold">Login</span>
              </Link>
              <Link
                href="/register"
                className="bg-yellow-400 text-gray-900 font-semibold px-6 py-2 rounded-lg shadow-md hover:bg-yellow-300 hover:scale-105 transition"
              >
                Get Started
              </Link>
            </div>
          )}
        </div>
      </section>

      <section className="flex-grow py-16 px-6 max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
          Powerful. Secure. Intuitive.
        </h2>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {features.map(({ icon: Icon, title, desc, color }) => (
            <div
              key={title}
              className="bg-white group p-6 rounded-2xl shadow-md hover:shadow-xl transition-transform transform hover:-translate-y-1 relative overflow-hidden"
            >
              <div
                className={`${color} inline-flex p-3 rounded-lg text-white mb-4 shadow-md group-hover:scale-110 transition`}
              >
                <Icon size={26} />
              </div>
              <h3 className="text-lg font-semibold mb-2">{title}</h3>
              <p className="text-gray-600 text-sm">{desc}</p>
              <div className="absolute inset-0 bg-gradient-to-br from-transparent via-white/5 to-transparent opacity-0 group-hover:opacity-100 transition" />
            </div>
          ))}
        </div>
      </section>

      <section className="text-center py-16 bg-gradient-to-r from-indigo-600 to-blue-600 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(255,255,255,0.1),transparent_70%)]" />

        <div className="relative z-10">
          <h2 className="text-3xl font-bold mb-3">
            {user ? "You're All Set!" : "Ready to take control?"}
          </h2>

          <p className="mb-6 text-gray-100">
            {user
              ? "Explore your dashboard to manage users, roles, and permissions."
              : "Empower your team with role-based access in seconds."}
          </p>

          {!user && (
            <Link
              href="/register"
              className="bg-white px-6 py-3 rounded-lg shadow-md hover:bg-gray-100 hover:scale-105 transition"
            >
              <span className="text-indigo-700 font-semibold">Create Account</span>
            </Link>
          )}

          {user && (
            <Link
              href="/admin/users"
              className="bg-yellow-400 text-gray-900 font-semibold px-6 py-3 rounded-lg shadow-md hover:bg-yellow-300 hover:scale-105 transition"
            >
              Go to Dashboard
            </Link>
          )}
        </div>
      </section>
    </div>
  );
}

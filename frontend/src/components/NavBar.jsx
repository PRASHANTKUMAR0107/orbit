"use client";

import Link from "next/link";
import { useSelector, useDispatch } from "react-redux";
import { logout } from "../redux/slices/authSlice";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Menu, Shield, X } from "lucide-react";

export default function NavBar() {
  const { user, permissions } = useSelector((s) => s.auth || {});
  const dispatch = useDispatch();
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);

  const has = (perm) => permissions?.includes(perm);

  const handleLogout = () => {
    dispatch(logout());
    router.push("/login");
  };

  const toggleMenu = () => setMenuOpen((p) => !p);

  return (
    <nav className="sticky top-0 z-50 backdrop-blur-md bg-white/80 shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Left: Logo */}
        <div className="flex items-center gap-3 justify-between w-full md:w-auto">
          <Link
            href="/"
            className="flex gap-2 items-center text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600 font-extrabold text-xl tracking-tight"
          >
            <Shield size={40} className="text-blue-600 rounded" />RBAC 
          </Link>
          {/* mobile */}
          <button
            className="md:hidden text-gray-700 hover:text-indigo-600 focus:outline-none"
            onClick={toggleMenu}
          >
            {menuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>

        <div className="hidden md:flex items-center gap-2">
          {has("view:analytics") && (
            <Link
              href="/analytics"
              className=""
            >
              <span className="text-sm text-gray-700 hover:text-indigo-700 hover:bg-blue-700/20 rounded-full p-1 px-2 transition">Analytics</span>
            </Link>
          )}
          {has("view:reports") && (
            <Link
              href="/reports"
              className="text-sm text-gray-700 hover:text-indigo-600 hover:underline underline-offset-4 transition"
            >
              <span className="text-sm text-gray-700 hover:text-indigo-700 hover:bg-blue-700/20 rounded-full p-1 px-2 transition">Reports</span> 
            </Link>
          )}
          {has("view:settings") && (
            <Link
              href="/settings"
              className="text-sm text-gray-700 hover:text-indigo-600 hover:underline underline-offset-4 transition"
            >
              <span className="text-sm text-gray-700 hover:text-indigo-700 hover:bg-blue-700/20 rounded-full p-1 px-2 transition">Settings</span>
            </Link>
          )}
          {has("view:help") && (
            <Link
              href="/help"
              className="text-sm text-gray-700 hover:text-indigo-600 hover:underline underline-offset-4 transition"
            >
              <span className="text-sm text-gray-700 hover:text-indigo-700 hover:bg-blue-700/20 rounded-full p-1 px-2 transition">Help</span>
            </Link>
          )}
          {has("view:users") && (
            <Link
              href="/admin/users"
              className="text-sm text-gray-700 hover:text-indigo-600 hover:underline underline-offset-4 transition"
            >
              <span className="text-sm text-gray-700 hover:text-indigo-700 hover:bg-blue-700/20 rounded-full p-1 px-2 transition">Users</span>
            </Link>
          )}
          {has("view:roles") && (
            <Link
              href="/admin/roles"
              className="text-sm text-gray-700 hover:text-indigo-600 hover:underline underline-offset-4 transition"
            >
              <span className="text-sm text-gray-700 hover:text-indigo-700 hover:bg-blue-700/20 rounded-full p-1 px-2 transition">Roles</span>
            </Link>
          )}
          {has("view:permissions") && (
            <Link
              href="/admin/permissions"
              className="text-sm text-gray-700 hover:text-indigo-600 hover:underline underline-offset-4 transition"
            >
              <span className="text-sm text-gray-700 hover:text-indigo-700 hover:bg-blue-700/20 rounded-full p-1 px-2 transition">Permissions</span>
            </Link>
          )}
        </div>

        <div className="hidden md:flex items-center gap-3">
          {user ? (
            <>
              <span className="text-sm text-gray-700 font-medium">
                Hi,{" "}
                <span className="text-indigo-600 font-semibold">{user.name}</span>
              </span>
              <button
                onClick={handleLogout}
                className="text-sm bg-gradient-to-r from-red-500 to-pink-500 text-white px-4 py-1.5 rounded-lg shadow hover:shadow-md transition hover:scale-105"
              >
                Logout
              </button>
            </>
          ) : (
            <div className="flex gap-2">
              <Link href="/login">
                <button className="text-sm bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-4 py-1.5 rounded-lg shadow hover:shadow-md transition hover:scale-105">
                  Login
                </button>
              </Link>
              <Link href="/register">
                <button className="text-sm bg-gradient-to-r from-green-500 to-teal-500 text-white px-4 py-1.5 rounded-lg shadow hover:shadow-md transition hover:scale-105">
                  Register
                </button>
              </Link>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200 shadow-inner px-5 pb-4 animate-fade-in">
          <div className="flex flex-col gap-2 py-3 text-sm">
            {has("view:analytics") && (
              <Link href="/analytics" className="hover:text-indigo-600 transition">
                Analytics
              </Link>
            )}
            {has("view:reports") && (
              <Link href="/reports" className="hover:text-indigo-600 transition">
                Reports
              </Link>
            )}
            {has("view:settings") && (
              <Link href="/settings" className="hover:text-indigo-600 transition">
                Settings
              </Link>
            )}
            {has("view:help") && (
              <Link href="/help" className="hover:text-indigo-600 transition">
                Help
              </Link>
            )}
            {has("view:users") && (
              <Link href="/admin/users" className="hover:text-indigo-600 transition">
                Users
              </Link>
            )}
            {has("view:roles") && (
              <Link href="/admin/roles" className="hover:text-indigo-600 transition">
                Roles
              </Link>
            )}
            {has("view:permissions") && (
              <Link href="/admin/permissions" className="hover:text-indigo-600 transition">
                Permissions
              </Link>
            )}
          </div>

          <div className="border-t border-gray-200 pt-3">
            {user ? (
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-700">
                  Hi,{" "}
                  <span className="font-semibold text-indigo-600">
                    {user.name}
                  </span>
                </span>
                <button
                  onClick={handleLogout}
                  className="text-sm bg-gradient-to-r from-red-500 to-pink-500 text-white px-3 py-1 rounded-lg shadow hover:scale-105 transition"
                >
                  Logout
                </button>
              </div>
            ) : (
              <div className="flex flex-col gap-2 mt-3">
                <Link href="/login">
                  <button className="w-full text-sm bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-3 py-1.5 rounded-lg shadow hover:shadow-md transition">
                    Login
                  </button>
                </Link>
                <Link href="/register">
                  <button className="w-full text-sm bg-gradient-to-r from-green-500 to-teal-500 text-white px-3 py-1.5 rounded-lg shadow hover:shadow-md transition">
                    Register
                  </button>
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
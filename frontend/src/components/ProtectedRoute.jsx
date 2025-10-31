"use client";

import { useSelector } from "react-redux";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function ProtectedRoute({ children, permission }) {
  const { user, permissions } = useSelector((s) => s.auth || {});
  const router = useRouter();

  useEffect(() => {
    if (!user) router.replace("/login");
    else if (permission && !permissions.includes(permission)) router.replace("/forbidden");
  }, [user, permissions]);

  if (!user) return null;
  if (permission && !permissions.includes(permission)) return null;
  return children;
}

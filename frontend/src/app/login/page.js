// "use client";

// import { useState } from "react";
// import { useDispatch } from "react-redux";
// import { login } from "../../redux/slices/authSlice";
// import { useRouter } from "next/navigation";

// export default function LoginPage() {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const dispatch = useDispatch();
//   const router = useRouter();
//   const [err, setErr] = useState(null);

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setErr(null);
//     const res = await dispatch(login({ email, password }));
//     if (res.meta.requestStatus === "fulfilled") {
//       router.push("/");
//     } else {
//       setErr(res.payload?.message || "Login failed");
//     }
//   };

//   return (
//     <div className="flex justify-center items-center h-[70vh]">
//       <form onSubmit={handleSubmit} className="bg-white p-6 rounded shadow w-full max-w-sm">
//         <h2 className="text-xl font-bold mb-4">Login</h2>
//         {err && <div className="text-red-600 mb-2">{err}</div>}
//         <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" className="w-full border rounded p-2 mb-3" />
//         <input value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" type="password" className="w-full border rounded p-2 mb-4" />
//         <button className="w-full bg-blue-600 text-white py-2 rounded">Login</button>
//       </form>
//     </div>
//   );
// }

"use client";

import { useState } from "react";
import { useDispatch } from "react-redux";
import { login } from "../../redux/slices/authSlice";
import { useRouter } from "next/navigation";
import { Lock } from "lucide-react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const dispatch = useDispatch();
  const router = useRouter();
  const [err, setErr] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErr(null);
    setLoading(true);
    const res = await dispatch(login({ email, password }));
    setLoading(false);
    if (res.meta.requestStatus === "fulfilled") {
      router.push("/");
    } else {
      setErr(res.payload?.message || "Invalid email or password");
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-700 px-4">
      <div className="bg-white/90 backdrop-blur-md rounded-2xl shadow-2xl p-8 w-full max-w-sm animate-fadeIn">

        <div className="flex flex-col items-center mb-6">
          <div className="bg-blue-100 text-blue-700 p-3 rounded-full mb-3 shadow">
            <Lock size={26} />
          </div>
          <h2 className="text-2xl font-bold text-gray-800">Welcome Back</h2>
          <p className="text-gray-500 text-sm mt-1">
            Log in to access your dashboard
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {err && (
            <div className="bg-red-100 text-red-700 px-3 py-2 rounded-md text-sm text-center">
              {err}
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email
            </label>
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              type="email"
              placeholder="Enter your email"
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none transition"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Password
            </label>
            <input
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              type="password"
              placeholder="Enter your password"
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none transition"
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className={`w-full text-white font-medium py-2 rounded-lg shadow-md transition 
              ${
                loading
                  ? "bg-blue-400 cursor-not-allowed"
                  : "bg-blue-600 hover:bg-blue-700 hover:scale-[1.02]"
              }`}
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        <p className="text-center text-gray-500 text-sm mt-5">
          Don’t have an account?{" "}
          <a
            href="/register"
            className="text-blue-600 hover:underline font-medium"
          >
            Register
          </a>
        </p>
      </div>
    </div>
  );
}

"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import Announcement from "./Announcement";

export default function LoginForm() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);

  const router = useRouter();

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!username || !password) {
      alert("username & password wajib diisi");
      return;
    }
    setLoading(true);
    setTimeout(() => {
      if (username === "admin" && password === "123") {
        alert("Login Success");
        router.push("/dashboard");
      } else {
        alert("Username atau Password salah");
        setUsername("");
        setPassword("");
      }
      setLoading(false);
    }, 2000);
  };
  return (
    <div className="flex min-h-screen">
      <div className="w-1/2 bg-blue-800 text-white  ">
        <Announcement />
      </div>
      {/* RIGHT */}
      <div className="w-full md:w-1/2 bg-white flex items-center justify-center">
        <form onSubmit={handleLogin} className="w-full max-w-md p-8">
          <h1 className="text-3xl font-bold mb-4 text-slate-800">
            Welcome to B2B Viktorindo
          </h1>

          <p className="text-slate-500">
            Please login with your username and password
          </p>
          {/* Username */}
          <div className="mb-6">
            <label className="block text-sm mb-2 text-slate-600">
              Username
            </label>

            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter username"
              className="w-full border-b-2 border-slate-300 p-2 outline-none focus:border-blue-500"
            />
          </div>
          {/* Password */}
          <div className="mb-6">
            <label className="block text-sm mb-2 text-slate-600">
              Password
            </label>

            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
              className="w-full border-b-2 border-slate-300 p-2 outline-none focus:border-blue-500"
            />
          </div>

          {/* Button Login */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-lg transition disabled:bg-slate-400"
          >
            {loading ? "LOADING..." : "LOGIN"}
          </button>
          {/* Remember & Forgot */}
          <div className="flex items-center justify-between mb-6">
            <label className="flex items-center gap-2 text-sm text-slate-600">
              <input type="checkbox" />
              Remember Password
            </label>

            <button className="text-sm text-blue-600 hover:underline">
              Forgot Password?
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

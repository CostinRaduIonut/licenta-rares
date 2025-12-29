"use client";
import { useState } from "react";
import { loginUser } from "../api";
import { Navbar, Footer } from "@/components";

export default function LoginPage() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [msg, setMsg] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await loginUser(form);
      localStorage.setItem("token", res.token);
      setMsg("Login successful!");
    } catch (err) {
      setMsg("Login failed");
    }
  };

  return (
    <div className="relative min-h-screen flex flex-col justify-between bg-gray-100">
      <Navbar />

      <main className="flex flex-col items-center justify-center flex-grow w-full bg-gradient-to-r from-yellow-800 via-amber-900 to-brown-900 p-8">
        <form
          onSubmit={handleSubmit}
          className="max-w-md w-full flex flex-col gap-5 bg-white p-8 rounded-lg shadow-md"
        >
          {/* Email */}
          <div className="relative z-0 w-full group">
            <input
              type="email"
              name="email"
              id="email"
              className="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-orange-600 peer"
              placeholder=" "
              required
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
            <label
              htmlFor="email"
              className="peer-focus:font-medium absolute text-sm text-gray-500 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:text-orange-600 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6"
            >
              Email
            </label>
          </div>

          {/* Password */}
          <div className="relative z-0 w-full group">
            <input
              type="password"
              name="password"
              id="password"
              className="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-orange-600 peer"
              placeholder=" "
              required
              onChange={(e) => setForm({ ...form, password: e.target.value })}
            />
            <label
              htmlFor="password"
              className="peer-focus:font-medium absolute text-sm text-gray-500 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:text-orange-600 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6"
            >
              Password
            </label>
          </div>

          {/* Submit button */}
          <button
            type="submit"
            className="text-white bg-orange-600 hover:bg-orange-700 focus:ring-4 focus:outline-none focus:ring-orange-300 font-medium rounded-lg text-sm w-full px-5 py-2.5 text-center"
          >
            Login
          </button>

          {/* Message */}
          {msg && (
            <p className={`mt-2 text-sm ${msg.includes("successful") ? "text-green-600" : "text-red-600"}`}>
              {msg}
            </p>
          )}
        </form>
      </main>

      <Footer />
    </div>
  );
}

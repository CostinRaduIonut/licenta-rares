"use client";
import { useState, useEffect } from "react";
import { Navbar, Footer } from "@/components";
import { jwtDecode } from "jwt-decode";

export default function MyAccountPage() {
  const [user, setUser] = useState({ username: "", email: "" });
  const [newPassword, setNewPassword] = useState("");
  const [msg, setMsg] = useState("");

  useEffect(() => {
    const fetchUser = async () => {
      const token = localStorage.getItem("token");
      if (!token) {
        setMsg("No token found, please login.");
        return;
      }

      try {
        const decoded: any = jwtDecode(token);
        const userId = decoded.id;
        const res = await fetch(`http://localhost:3000/auth/${userId}`, {
          method: "GET",
          headers: { Authorization: `Bearer ${token}` },
        });

        if (res.ok) {
          const data = await res.json();
          setUser(data);
        } else {
          const error = await res.json();
          setMsg(error.message || "Failed to fetch user data");
        }
      } catch (err) {
        setMsg("Network error or invalid token");
      }
    };

    fetchUser();
  }, []);

  const handleResetPassword = async () => {
    if (!newPassword) {
      setMsg("Please enter a new password");
      return;
    }

    const token = localStorage.getItem("token");
    const decoded: any = jwtDecode(token!);
    const userId = decoded.id;

    try {
      const res = await fetch(`http://localhost:3000/auth/${userId}/password`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ password: newPassword }),
      });

      const data = await res.json();
      if (res.ok) {
        setMsg("Password changed successfully");
        setNewPassword("");
      } else {
        setMsg(data.message || "Error resetting password");
      }
    } catch (err) {
      setMsg("Network error");
    }
  };

  return (
    <div className="relative min-h-screen flex flex-col justify-between bg-gray-100">
      <Navbar />

      <main className="flex flex-col items-center justify-center flex-grow w-full bg-gradient-to-r from-yellow-800 via-amber-900 to-brown-900 p-8">
        <div className="max-w-md w-full flex flex-col gap-5 bg-white p-8 rounded-lg shadow-md">
          <h2 className="text-xl font-bold mb-4">My Account</h2>

          {/* Username */}
          <div className="relative z-0 w-full group">
            <input
              type="text"
              value={user.username}
              readOnly
              className="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-orange-600 peer"
              placeholder=" "
            />
            <label className="absolute text-sm text-gray-500 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:text-orange-600 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">
              Username
            </label>
          </div>

          {/* Email */}
          <div className="relative z-0 w-full group">
            <input
              type="email"
              value={user.email}
              readOnly
              className="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-orange-600 peer"
              placeholder=" "
            />
            <label className="absolute text-sm text-gray-500 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:text-orange-600 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">
              Email
            </label>
          </div>

          {/* New Password */}
          <div className="relative z-0 w-full group">
            <input
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-orange-600 peer"
              placeholder=" "
            />
            <label className="absolute text-sm text-gray-500 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:text-orange-600 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">
              New Password
            </label>
          </div>

          <button
            onClick={handleResetPassword}
            className="text-white bg-orange-600 hover:bg-orange-700 focus:ring-4 focus:outline-none focus:ring-orange-300 font-medium rounded-lg text-sm w-full px-5 py-2.5 text-center"
          >
            Reset Password
          </button>

          {msg && (
            <p
              className={`mt-2 text-sm ${
                msg.includes("successfully") ? "text-green-600" : "text-red-600"
              }`}
            >
              {msg}
            </p>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}

"use client";
import React, { useEffect, useState } from "react";

export default function CardSocialTraffic() {
  const [totalUsers, setTotalUsers] = useState(0);
  const [newUsersThisMonth, setNewUsersThisMonth] = useState(0);

  useEffect(() => {
    const fetchUserStats = async () => {
      try {
        const res = await fetch("http://localhost:3000/users/stats");
        const data = await res.json();
        setTotalUsers(data.total);
        setNewUsersThisMonth(data.newThisMonth);
      } catch (err) {
        console.error("Error fetching user stats:", err);
      }
    };
    fetchUserStats();
  }, []);

  return (
    <div className="relative flex flex-col min-w-0 break-words bg-white w-full mb-6 shadow-lg rounded p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-base text-blueGray-700">
          User Statistics
        </h3>
      </div>

      <div className="grid grid-cols-2 gap-6">
        <div className="bg-blue-50 rounded-xl p-4 text-center shadow-sm">
          <p className="text-sm text-blueGray-500 uppercase font-bold mb-1">
            Total Useri
          </p>
          <h2 className="text-2xl font-bold text-blue-600">{totalUsers}</h2>
        </div>
        <div className="bg-green-50 rounded-xl p-4 text-center shadow-sm">
          <p className="text-sm text-blueGray-500 uppercase font-bold mb-1">
            New Useri this month
          </p>
          <h2 className="text-2xl font-bold text-green-600">{newUsersThisMonth}</h2>
        </div>
      </div>
    </div>
  );
}

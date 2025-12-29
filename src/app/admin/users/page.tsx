"use client";
import React from "react";
import { Footer, Navbar } from "@/components";
import Sidebar from "../sidebar";
import CardSales from "@/components/cart-sales";
import CardUsersList from "@/components/cart-users";

export default function UsersDashboard() {
  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-r from-yellow-800 via-amber-900 to-brown-900">
      <Navbar />

      <div className="flex flex-1 mt-20">
        <div className="w-64 flex-shrink-0">
          <Sidebar />
        </div>

        {/* Content area */}
        <div className="flex-1 flex flex-col p-4">
          <div className="flex-1">
            <CardUsersList />
          </div>

          {/* Footer lipit de jos */}
        </div>
      </div>
      <Footer className="mt-auto" />
    </div>
  );
}

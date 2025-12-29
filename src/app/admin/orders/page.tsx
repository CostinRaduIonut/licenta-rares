"use client";
import React from "react";
import { Footer, Navbar } from "@/components";
import Sidebar from "../sidebar";
import CardProducts from "@/components/cart-sales";

export default function Dashboard() {
  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-r from-yellow-800 via-amber-900 to-brown-900">
      <Navbar />

      {/* Main content */}
      <div className="flex flex-1 mt-20">
        {/* Sidebar */}
        <div className="w-64 flex-shrink-0">
          <Sidebar />
        </div>

        {/* Content area */}
        <div className="flex-1 flex flex-col p-4">
          <div className="flex-1">
            <CardProducts />
          </div>

          {/* Footer lipit de jos */}
        </div>
      </div>
      <Footer className="mt-auto" />
    </div>
  );
}

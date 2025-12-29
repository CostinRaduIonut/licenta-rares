"use client";
import React, { useEffect, useState } from "react";

import CardLineChart from "@/components/cart-line-chart";
import CardBarChart from "@/components/cart-bar-chart";
import CardSocialTraffic from "@/components/cart-social-traffic";
import { Footer, Navbar } from "@/components";
import Sidebar from "./sidebar";
import CardPageVisits from "@/components/cart-page-visits";

export default function Dashboard() {
  return (
    <>
      <div className="flex min-h-screen bg-gradient-to-r from-yellow-800 via-amber-900 to-brown-900">
        <div className="w-64 flex-shrink-0">
          <Sidebar />
        </div>
        <Navbar />
        <div className="flex-1 flex flex-col mt-20">
          <div className="flex flex-wrap p-4">
            <div className="w-full xl:w-8/12 mb-6 xl:mb-0 px-2 overflow-x-auto">
              <CardLineChart />
            </div>
            <div className="w-full xl:w-4/12 px-2 overflow-x-auto">
              <CardBarChart />
            </div>
          </div>

          <div className="flex flex-wrap p-4 mt-4">
            <div className="w-full xl:w-8/12 mb-6 xl:mb-0 px-2">
              <CardPageVisits />
            </div>
            <div className="w-full xl:w-4/12 px-2">
              <CardSocialTraffic />
            </div>
          </div>

          <Footer />
        </div>
      </div>
    </>
  );
}

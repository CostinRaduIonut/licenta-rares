"use client";

import React, { useEffect, useRef } from "react";
import { Chart, BarController, BarElement, CategoryScale, LinearScale, Title, Tooltip, Legend } from "chart.js";

// Register componentele necesare Chart.js v3+
Chart.register(BarController, BarElement, CategoryScale, LinearScale, Title, Tooltip, Legend);

export default function CardBarChart() {
  const chartRef = useRef<HTMLCanvasElement | null>(null);
  const chartInstanceRef = useRef<Chart | null>(null);

  useEffect(() => {
    if (!chartRef.current) return;

    // distruge graficul vechi dacă există
    if (chartInstanceRef.current) chartInstanceRef.current.destroy();

    const ctx = chartRef.current.getContext("2d");
    if (!ctx) return;

    chartInstanceRef.current = new Chart(ctx, {
      type: "bar",
      data: {
        labels: ["January", "February", "March", "April", "May", "June", "July"],
        datasets: [
          {
            label: new Date().getFullYear().toString(),
            backgroundColor: "#ed64a6",
            borderColor: "#ed64a6",
            data: [30, 78, 56, 34, 100, 45, 13],
            barThickness: 8,
          },
          {
            label: (new Date().getFullYear() - 1).toString(),
            backgroundColor: "#4c51bf",
            borderColor: "#4c51bf",
            data: [27, 68, 86, 74, 10, 4, 87],
            barThickness: 8,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            labels: {
              color: "rgba(0,0,0,0.7)",
            },
            position: "bottom",
            align: "end",
          },
          title: {
            display: true,
            text: "Total Orders",
            color: "rgba(0,0,0,0.8)",
          },
          tooltip: {
            mode: "index",
            intersect: false,
          },
        },
        scales: {
          x: {
            display: true,
            title: {
              display: true,
              text: "Month",
              color: "rgba(0,0,0,0.7)",
            },
            grid: {
              color: "rgba(33,37,41,0.3)",
              borderDash: [2],
              borderDashOffset: 2,
            },
            ticks: {
              color: "rgba(0,0,0,0.7)",
            },
          },
          y: {
            display: true,
            title: {
              display: true,
              text: "Value",
              color: "rgba(0,0,0,0.7)",
            },
            grid: {
              color: "rgba(33,37,41,0.15)",
              borderDash: [2],
              borderDashOffset: 2,
            },
            ticks: {
              color: "rgba(0,0,0,0.7)",
            },
          },
        },
      },
    });
  }, []);

  return (
    <div className="relative flex flex-col h-80 w-full bg-white p-4 rounded-lg shadow-md">
      <div className="rounded-t mb-0 px-4 py-3 bg-transparent">
        <div className="flex flex-wrap items-center">
          <div className="relative w-full flex-grow">
            <h6 className="uppercase text-blueGray-400 mb-1 text-xs font-semibold">
              Performance
            </h6>
            <h2 className="text-blueGray-700 text-xl font-semibold">Total Orders</h2>
          </div>
        </div>
      </div>
      <div className="p-4 flex-auto">
        <div className="relative h-full">
          <canvas ref={chartRef}></canvas>
        </div>
      </div>
    </div>
  );
}

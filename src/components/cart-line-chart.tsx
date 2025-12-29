"use client";

import React, { useEffect, useState, useRef } from "react";
import {
  Chart,
  LineController,
  LineElement,
  PointElement,
  LinearScale,
  CategoryScale,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

Chart.register(LineController, LineElement, PointElement, LinearScale, CategoryScale, Title, Tooltip, Legend);

interface SalesData {
  month: string;
  totalSales: number;
}

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];

export default function CardLineChart() {
  const [salesData, setSalesData] = useState<SalesData[]>([]);
  const chartRef = useRef<HTMLCanvasElement | null>(null);
  const chartInstanceRef = useRef<Chart | null>(null);

  useEffect(() => {
    const fetchSalesData = async () => {
      try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/orders/sales-stats`);
        const data: SalesData[] = await res.json();

        // Complete all months with 0 if missing
        const completeData = MONTHS.map(month => {
          const found = data.find(d => d.month.trim() === month);
          return { month, totalSales: found ? Number(found.totalSales) : 0 };
        });

        setSalesData(completeData);
      } catch (err) {
        console.error("Error fetching sales data", err);
      }
    };

    fetchSalesData();
  }, []);

  useEffect(() => {
    if (!salesData.length || !chartRef.current) return;

    if (chartInstanceRef.current) chartInstanceRef.current.destroy();

    chartInstanceRef.current = new Chart(chartRef.current, {
      type: "line",
      data: {
        labels: salesData.map(d => d.month),
        datasets: [
          {
            label: "Sales",
            data: salesData.map(d => d.totalSales),
            borderColor: "#4c51bf",
            backgroundColor: "#4c51bf",
            fill: true,
            tension: 0.3,
            pointRadius: 4,
            pointHoverRadius: 6,
            spanGaps: true
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { labels: { color: "white" } },
          title: { display: true, text: "Monthly Sales", color: "white" },
          tooltip: { enabled: true }
        },
        scales: {
          x: {
            ticks: { color: "rgba(255,255,255,0.8)" },
            grid: { color: "rgba(33,37,41,0.3)" }
          },
          y: {
            ticks: { color: "rgba(255,255,255,0.8)" },
            grid: { color: "rgba(255,255,255,0.15)" },
            beginAtZero: true
          }
        }
      }
    });
  }, [salesData]);

  return (
    <div className="relative h-80 w-full bg-white p-4 rounded-lg shadow-md">
      <canvas ref={chartRef} className="w-full h-full"></canvas>
    </div>
  );
}

"use client";
import React, { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

export default function CardPageVisits() {
  const [pages, setPages] = useState([]);
  const pathname = usePathname() || "/"; 

  useEffect(() => {
    async function fetchVisits() {
      try {
        const res = await fetch("/api/visits", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ page: pathname }),
        });
        const data = await res.json();

        const pagesArray = Object.entries(data).map(([name, visitors]) => ({
          name,
          visitors,
        }));

        setPages(pagesArray);
      } catch (err) {
        console.error("Error fetching visits:", err);
      }
    }

    fetchVisits();
  }, [pathname]);

  if (!pages.length) return <div>Loading visits...</div>;

  return (
    <div className="relative flex flex-col min-w-0 break-words bg-white w-full mb-6 shadow-lg rounded">
      <div className="rounded-t mb-0 px-4 py-3 border-0">
        <h3 className="font-semibold text-base text-blueGray-700">Page visits</h3>
      </div>
      <div className="block w-full overflow-x-auto">
        <table className="items-center w-full bg-transparent border-collapse">
          <thead>
            <tr>
              <th className="px-6 py-3 text-xs uppercase font-semibold text-left">Page name</th>
              <th className="px-6 py-3 text-xs uppercase font-semibold text-left">Visitors</th>
            </tr>
          </thead>
          <tbody>
            {pages.map((page, index) => (
              <tr key={index}>
                <td className="border-t px-6 py-3 text-left">{page.name}</td>
                <td className="border-t px-6 py-3">{page.visitors}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

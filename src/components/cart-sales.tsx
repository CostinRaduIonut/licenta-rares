"use client";
import React, { useEffect, useState } from "react";

interface OrderProduct {
  productId: number;
  name: string;
  quantity: number;
  price: number;
}

interface Order {
  id: number;
  products: OrderProduct[];
  paymentMethod: string;
  createdAt: string;
}

interface ProductSale {
  productId: number;
  name: string;
  quantity: number;
  date: string;
  paymentMethod: string;
}

export default function CardSales() {
  const [sales, setSales] = useState<ProductSale[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchOrders() {
      try {
        const res = await fetch("http://localhost:3000/orders/all");
        const orders: Order[] = await res.json();

        const allSales: ProductSale[] = orders.flatMap((order) =>
          order.products.map((prod) => ({
            
            productId: prod.productId,
            name: prod.name,
            quantity: prod.quantity,
            date: new Date(order.createdAt).toLocaleDateString(),
            paymentMethod: order.paymentMethod,
          }))
        );

        setSales(allSales);
      } catch (err) {
        console.error("Error fetching orders:", err);
      } finally {
        setLoading(false);
      }
    }

    fetchOrders();
  }, []);

  if (loading) return <div>Loading sales...</div>;
  if (!sales.length) return <div>No sales yet</div>;

  return (
    <div className="relative flex flex-col min-w-0 break-words bg-white w-full mb-6 shadow-lg rounded">
      <div className="rounded-t mb-0 px-4 py-3 border-0">
        <h3 className="font-semibold text-base text-blueGray-700">Product Sales</h3>
      </div>
      <div className="block w-full overflow-x-auto">
        <table className="items-center w-full bg-transparent border-collapse">
          <thead>
            <tr>
              <th className="px-6 py-3 text-xs uppercase font-semibold text-left">Product name</th>
              <th className="px-6 py-3 text-xs uppercase font-semibold text-left">Quantity Sold</th>
              <th className="px-6 py-3 text-xs uppercase font-semibold text-left">Date</th>
              <th className="px-6 py-3 text-xs uppercase font-semibold text-left">Payment Method</th>
            </tr>
          </thead>
          <tbody>
            {sales.map((sale, index) => (
              <tr key={index}>
                <td className="border-t px-6 py-3 text-left">{sale.name}</td>
                <td className="border-t px-6 py-3">{sale.quantity}</td>
                <td className="border-t px-6 py-3">{sale.date}</td>
                <td className="border-t px-6 py-3">{sale.paymentMethod}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

"use client";
import { useCart } from "@/components/cart-context";
import NewNav from "@/components/nav";
import { Footer } from "@/components";
import Link from "next/link";

export default function CartPage() {
  const { cart, removeFromCart, clearCart } = useCart();

  const total = cart.reduce((sum, item) => sum + item.pret * item.quantity, 0);

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <NewNav />

      <main className="flex-grow pt-24 max-w-4xl mx-auto px-4 w-full">
        <h1 className="text-4xl font-extrabold mb-8 text-center text-gray-800">
          Shopping Cart
        </h1>

        {cart.length === 0 ? (
          <p className="text-center text-gray-600 text-lg">
            Your cart is empty.
          </p>
        ) : (
          <>
            <ul className="space-y-4">
              {cart.map((item) => (
                <li
                  key={item.id}
                  className="flex justify-between items-center bg-white shadow-sm hover:shadow-md transition-shadow p-4 rounded-2xl border border-gray-100"
                >
                  <div className="flex items-center space-x-4">
                    {item.image && (
                      <img
                        src={`http://localhost:3000/${item.image}`}
                        alt={item.denumireProdus}
                        className="w-16 h-16 object-cover rounded-lg"
                      />
                    )}
                    <div>
                      <p className="font-semibold text-gray-900">{item.denumireProdus}</p>
                      <p className="text-gray-600 text-sm">
                        {item.pret} RON × {item.quantity}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="text-red-500 font-semibold hover:text-red-700 transition-colors"
                  >
                    Remove
                  </button>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
              <p className="text-2xl font-bold text-gray-800">
                Total: {total.toFixed(2)} RON
              </p>
              <div className="flex gap-3">
                <button
                  onClick={clearCart}
                  className="bg-gray text-white px-6 py-2 rounded"
                >
                  Empty Cart
                </button>
                <Link
                  href="/shop/checkout"
                  className="bg-orange-900 text-white px-4 py-2 rounded text-white font-regular shadow-md transition-all duration-300 hover:bg-gray-900"
                >
                  Finalize Order
                </Link>
              </div>
            </div>
          </>
        )}
      </main>

      <Footer />
    </div>
  );
}

"use client";
import { Footer, Navbar } from "@/components";
import NewNav from "@/components/nav";
import { useCart } from "@/components/cart-context";
import { useEffect, useState } from "react";
import { notFound } from "next/navigation";
import Link from "next/link";

type Product = {
  id: number;
  denumireProdus: string;
  pret: number;
  descriere?: string;
  ingrediente?: string;
  image?: string;
  stoc: boolean;
  categorie: string;
};

export default function ProductPage({ params }: { params: { id: string } }) {
  const [product, setProduct] = useState<Product | null>(null);
  const { addToCart } = useCart();
  const [ordered, setOrdered] = useState<boolean>(false);
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await fetch(`http://localhost:3000/products/${params.id}`);
        if (!res.ok) return;
        const data = await res.json();
        setProduct(data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchProduct();
  }, [params.id]);

  if (!product) return <div>Loading...</div>;

  return (
    <>
      <div className="mb-5">
        <NewNav />
      </div>

      <div className="pt-20 bg-gray-100 dark:bg-gray-800 py-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row -mx-4">
            <div className="md:flex-1 px-4">
              <div className="h-[460px] rounded-lg bg-gray-300 dark:bg-gray-700 mb-4">
                {product.image && (
                  <img
                    className="w-full h-full object-cover"
                    src={`http://localhost:3000/${product.image}`}
                    alt={product.denumireProdus}
                  />
                )}
              </div>

              <div className="flex -mx-2 mb-4">
                <div className="w-full px-2">
                  {ordered && (
                    <a href="/shop/cart">
                      <button className="bg-orange-900 text-white px-4 py-2 rounded text-white font-regular shadow-md transition-all duration-300 hover:bg-gray-900">
                        See the order
                      </button>
                    </a>
                  )}
                  {!ordered && (
                    <button
                      onClick={() => {
                        setOrdered(!ordered);
                        addToCart(product);
                      }}
                      className="bg-orange-900 text-white px-4 py-2 rounded text-white font-regular shadow-md transition-all duration-300 hover:bg-gray-900"
                    >
                      Add to cart
                    </button>
                  )}
                </div>
              </div>
            </div>

            <div className="md:flex-1 px-4">
              <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">
                {product.denumireProdus}
              </h2>

              <p className="text-gray-600 dark:text-gray-300 text-sm mb-4">
                {product.descriere || "Fără descriere"}
              </p>

              <div className="flex mb-4">
                <div className="mr-4">
                  <span className="font-bold text-gray-700 dark:text-gray-300">
                    Price:
                  </span>
                  <span className="text-gray-600 dark:text-gray-300">
                    {" "}
                    {product.pret} RON
                  </span>
                </div>
                <div>
                  <span className="font-bold text-gray-700 dark:text-gray-300">
                    Availability:
                  </span>
                  <span className="text-gray-600 dark:text-gray-300">
                    {" "}
                    {product.stoc ? "In Stock" : "Out of Stock"}
                  </span>
                </div>
              </div>

              <div>
                <span className="font-bold text-gray-700 dark:text-gray-300">
                  Product Description:
                </span>
                <p className="text-gray-600 dark:text-gray-300 text-sm mt-2">
                  {product.descriere || "Fără descriere"}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}

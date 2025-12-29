"use client";

import { Typography } from "@material-tailwind/react";
import Link from "next/link";
import { useState, useEffect } from "react";

const ProductSection = () => {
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

  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch("http://localhost:3000/products");
        const data = await res.json();

        console.log("Fetched data:", data);

        if (Array.isArray(data)) {
          setProducts(data);
        } else if (Array.isArray(data.products)) {
          setProducts(data.products);
        } else {
          console.warn("Unexpected API format:", data);
          setProducts([]);
        }
      } catch (err) {
        console.error("Eroare la fetch produse:", err);
        setProducts([]);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  if (loading) {
    return (
      <section className="px-2 py-2 mt-6">
        <div className="container text-center shadow">
          <Typography variant="h5" color="gray">
            Produsele se încarcă...
          </Typography>
        </div>
      </section>
    );
  }

  return (
    <section className="px-2 py-2 mt-6">
      <div className="container mx-auto">
        <Typography
          variant="h3"
          className="font-bold uppercase mb-4 text-center"
          color="black"
        >
          Lista de Produse
        </Typography>

        {products.length === 0 ? (
          <Typography variant="h6" color="gray" className="text-center">
            Nu există produse disponibile.
          </Typography>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {products.map((prod) => (
              <Link key={prod.id} href={`shop/product/${prod.id}`}>
                <div className="border p-4 rounded-lg shadow hover:shadow-lg transition">
                  <Typography
                    variant="h5"
                    className="font-semibold text-stone-900"
                  >
                    {prod.denumireProdus}
                  </Typography>
                  {prod.image && (
                    <img
                      src={`http://localhost:3000/${prod.image}`}
                      alt={prod.denumireProdus}
                      className="w-full h-48 object-cover rounded mb-3"
                    />
                  )}
                  <Typography className="mt-1 text-sm text-gray-600">
                    Categorie:{" "}
                    {!prod.categorie || prod.categorie === "uncategorized"
                      ? "Nespecificat"
                      : prod.categorie}
                  </Typography>
                  <Typography color="blue-gray" className="mt-2">
                    {prod.descriere || "Fără descriere"}
                  </Typography>
                  <Typography className="mt-1 text-sm text-gray-600">
                    Ingrediente: {prod.ingrediente || "Nespecificat"}
                  </Typography>
                  <Typography className="mt-3 font-bold text-amber-900">
                    {prod.pret || "Negociabil"} RON
                  </Typography>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default ProductSection;

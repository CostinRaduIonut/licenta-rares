"use client";

import {
  Typography,
  Input,
  Select,
  Option,
  Button,
} from "@material-tailwind/react";
import Link from "next/link";
import { useState, useEffect } from "react";

const ShopContent = () => {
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

  // Filters
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [minPrice, setMinPrice] = useState<number | "">("");
  const [maxPrice, setMaxPrice] = useState<number | "">("");

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch("http://localhost:3000/products");
        const data = await res.json();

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

  // Unique categories for filter
  const categories = Array.from(
    new Set(products.map((p) => p.categorie || "Nespecificat"))
  );

  const filteredProducts = products.filter((prod) => {
    const matchesSearch = prod.denumireProdus
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    const matchesCategory =
      categoryFilter === "all" || prod.categorie === categoryFilter;

    const matchesMinPrice = minPrice === "" || prod.pret >= Number(minPrice);

    const matchesMaxPrice = maxPrice === "" || prod.pret <= Number(maxPrice);

    return (
      matchesSearch && matchesCategory && matchesMinPrice && matchesMaxPrice
    );
  });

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
      <label
        for="default-search"
        class="mb-2 text-sm font-medium text-gray-900 sr-only dark:text-white"
      >
        Search
      </label>
      
      <div className="container mx-auto">
        <input
          type="search"
          id="default-search"
          className="block w-full p-4 ps-10 text-sm text-gray-900 border border-gray-300 rounded-lg bg-gray-50 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 mb-5"
          placeholder="Search our products..."
          required
        />
       
        <Typography
          variant="h3"
          className="font-bold uppercase mb-4 text-center"
          color="black"
        >
          Lista de Produse
        </Typography>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {/* Filters Sidebar */}
          <div className="md:col-span-1 flex flex-col gap-4">
            <Select
              label="Categorie"
              value={categoryFilter}
              onChange={(value) => setCategoryFilter(value)}
              displayValue={(cat) =>
                cat === "all" ? "Toate categoriile" : cat
              }
            >
              <Option value="all">Toate categoriile</Option>
              {categories.map((cat) => (
                <Option key={cat} value={cat}>
                  {cat}
                </Option>
              ))}
            </Select>

            <Input
              label="Preț minim"
              type="number"
              value={minPrice}
              onChange={(e) =>
                setMinPrice(e.target.value ? Number(e.target.value) : "")
              }
            />
            <Input
              label="Preț maxim"
              type="number"
              value={maxPrice}
              onChange={(e) =>
                setMaxPrice(e.target.value ? Number(e.target.value) : "")
              }
            />
            <Button
              onClick={() => {
                setSearchTerm("");
                setCategoryFilter("all");
                setMinPrice("");
                setMaxPrice("");
              }}
              className="rounded bg-orange-900 hover:bg-gray-900 text-white"
            >
              Reset
            </Button>
          </div>

          <div className="md:col-span-3 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.length === 0 ? (
              <Typography
                variant="h6"
                color="gray"
                className="text-center md:col-span-3"
              >
                Nu există produse care să corespundă filtrului.
              </Typography>
            ) : (
              filteredProducts.map((prod) => (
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
              ))
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ShopContent;

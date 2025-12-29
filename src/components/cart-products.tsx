"use client";
import React, { useEffect, useState } from "react";

interface Product {
  id: number;
  denumireProdus: string;
  pret: number;
  descriere?: string;
  categorie?: string;
  ingrediente?: string;
  image?: string;
  stoc?: boolean;
}

export default function CardProductsList() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editingData, setEditingData] = useState<Partial<Product>>({});
  const token = localStorage.getItem("token");

  useEffect(() => {
    async function fetchProducts() {
      try {
        const res = await fetch("http://localhost:3000/products");
        const data: Product[] = await res.json();
        setProducts(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    fetchProducts();
  }, []);

  const startEditing = (product: Product) => {
    setEditingId(product.id);
    setEditingData({ ...product });
  };

  const handleChange = (field: keyof Product, value: any) => {
    setEditingData((prev) => ({ ...prev, [field]: value }));
  };

  const saveChanges = async () => {
    if (editingId === null) return;

    try {
      const formData = new FormData();
      Object.entries(editingData).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          formData.append(
            key,
            value instanceof File ? value : value.toString()
          );
        }
      });

      const res = await fetch(`http://localhost:3000/products/${editingId}`, {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      });

      const updated = await res.json();
      setProducts((prev) =>
        prev.map((p) => (p.id === updated.id ? updated : p))
      );
    } catch (err) {
      console.error(err);
    } finally {
      setEditingId(null);
    }
  };

  if (loading) return <div>Loading products...</div>;
  if (!products.length) return <div>No products found</div>;

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-gray-200 border">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-4 py-2">ID</th>
            <th className="px-4 py-2">Name</th>
            <th className="px-4 py-2">Price</th>
            <th className="px-4 py-2">Description</th>
            <th className="px-4 py-2">Category</th>
            <th className="px-4 py-2">Ingredients</th>
            <th className="px-4 py-2">Image</th>
            <th className="px-4 py-2">In Stock</th>
            <th className="px-4 py-2">Edit</th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {products.map((product) => (
            <tr key={product.id} className="hover:bg-gray-50">
              <td className="px-4 py-2">{product.id}</td>
              {editingId === product.id ? (
                <>
                  <td className="px-2 py-1">
                    <input
                      value={editingData.denumireProdus}
                      onChange={(e) =>
                        handleChange("denumireProdus", e.target.value)
                      }
                      className="border px-1 py-0.5 w-full"
                    />
                  </td>
                  <td className="px-2 py-1">
                    <input
                      type="number"
                      value={editingData.pret}
                      onChange={(e) =>
                        handleChange("pret", parseFloat(e.target.value))
                      }
                      className="border px-1 py-0.5 w-full"
                    />
                  </td>
                  <td className="px-2 py-1">
                    <input
                      value={editingData.descriere || ""}
                      onChange={(e) =>
                        handleChange("descriere", e.target.value)
                      }
                      className="border px-1 py-0.5 w-full"
                    />
                  </td>
                  <td className="px-2 py-1">
                    <input
                      value={editingData.categorie || ""}
                      onChange={(e) =>
                        handleChange("categorie", e.target.value)
                      }
                      className="border px-1 py-0.5 w-full"
                    />
                  </td>
                  <td className="px-2 py-1">
                    <input
                      value={editingData.ingrediente || ""}
                      onChange={(e) =>
                        handleChange("ingrediente", e.target.value)
                      }
                      className="border px-1 py-0.5 w-full"
                    />
                  </td>
                  <td className="px-2 py-1">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => {
                        if (e.target.files?.[0])
                          handleChange("image", e.target.files[0]);
                      }}
                      className="border px-1 py-0.5 w-full"
                    />
                  </td>

                  <td className="px-2 py-1">
                    <select
                      value={editingData.stoc ? "true" : "false"}
                      onChange={(e) =>
                        handleChange("stoc", e.target.value === "true")
                      }
                      className="border px-1 py-0.5 w-full"
                    >
                      <option value="true">Yes</option>
                      <option value="false">No</option>
                    </select>
                  </td>
                  <td className="px-2 py-1">
                    <button
                      onClick={saveChanges}
                      className="bg-green-500 text-white px-2 py-1 rounded hover:bg-green-600"
                    >
                      Save
                    </button>
                  </td>
                </>
              ) : (
                <>
                  <td className="px-4 py-2">{product.denumireProdus}</td>
                  <td className="px-4 py-2">{product.pret}</td>
                  <td className="px-4 py-2">{product.descriere || "-"}</td>
                  <td className="px-4 py-2">{product.categorie || "-"}</td>
                  <td className="px-4 py-2">{product.ingrediente || "-"}</td>
                  <td className="px-4 py-2">{product.image || "-"}</td>
                  <td className="px-4 py-2">{product.stoc ? "Yes" : "No"}</td>
                  <td className="px-4 py-2">
                    <button
                      onClick={() => startEditing(product)}
                      className="bg-blue-500 text-white px-2 py-1 rounded hover:bg-blue-600"
                    >
                      Edit
                    </button>
                  </td>
                </>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

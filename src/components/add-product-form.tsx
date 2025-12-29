"use client";

import React, { useState } from "react";

export default function AddProductForm() {
  const [denumireProdus, setDenumireProdus] = useState("");
  const [pret, setPret] = useState<number | "">("");
  const [descriere, setDescriere] = useState("");
  const [categorie, setCategorie] = useState("");
  const [ingrediente, setIngrediente] = useState("");
  const [stoc, setStoc] = useState("true");
  const [image, setImage] = useState<File | null>(null);

  const [message, setMessage] = useState<string | null>(null);
  const token = typeof window !== "undefined" ? localStorage.getItem("token") : null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!token) {
      setMessage("Not authenticated.");
      return;
    }

    const formData = new FormData();
    formData.append("denumireProdus", denumireProdus);
    formData.append("pret", pret.toString());
    formData.append("descriere", descriere);
    formData.append("categorie", categorie);
    formData.append("ingrediente", ingrediente);
    formData.append("stoc", stoc);
    if (image) formData.append("image", image);

    try {
      const res = await fetch("http://localhost:3000/products", {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
        body: formData,
      });

      if (!res.ok) throw new Error("Error adding product");

      setMessage("Product added successfully!");
      setDenumireProdus("");
      setPret("");
      setDescriere("");
      setCategorie("");
      setIngrediente("");
      setStoc("true");
      setImage(null);
    } catch (err) {
      setMessage("Failed to add product.");
      console.error(err);
    }
  };

  return (
    <div className="w-full max-w-3xl mx-auto p-8 border rounded-xl shadow-lg bg-white mt-6">
      <h2 className="text-3xl font-semibold mb-6 text-gray-700">Add New Product</h2>

      {message && (
        <div className="mb-4 p-3 text-white rounded bg-blue-600">
          {message}
        </div>
      )}

      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">

        <div className="col-span-1">
          <label className="block mb-1 font-medium text-gray-700">Product Name</label>
          <input
            type="text"
            value={denumireProdus}
            onChange={(e) => setDenumireProdus(e.target.value)}
            className="border px-3 py-2 rounded-lg w-full focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        <div className="col-span-1">
          <label className="block mb-1 font-medium text-gray-700">Price</label>
          <input
            type="number"
            value={pret}
            onChange={(e) => setPret(Number(e.target.value))}
            className="border px-3 py-2 rounded-lg w-full focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        <div className="col-span-1">
          <label className="block mb-1 font-medium text-gray-700">Category</label>
          <input
            type="text"
            value={categorie}
            onChange={(e) => setCategorie(e.target.value)}
            className="border px-3 py-2 rounded-lg w-full focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="col-span-1">
          <label className="block mb-1 font-medium text-gray-700">Ingredients</label>
          <input
            type="text"
            value={ingrediente}
            onChange={(e) => setIngrediente(e.target.value)}
            className="border px-3 py-2 rounded-lg w-full focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="col-span-2">
          <label className="block mb-1 font-medium text-gray-700">Description</label>
          <textarea
            value={descriere}
            onChange={(e) => setDescriere(e.target.value)}
            className="border px-3 py-2 rounded-lg w-full h-24 resize-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="col-span-1">
          <label className="block mb-1 font-medium text-gray-700">In Stock</label>
          <select
            value={stoc}
            onChange={(e) => setStoc(e.target.value)}
            className="border px-3 py-2 rounded-lg w-full focus:ring-2 focus:ring-blue-500"
          >
            <option value="true">Yes</option>
            <option value="false">No</option>
          </select>
        </div>

        <div className="col-span-1">
          <label className="block mb-1 font-medium text-gray-700">Image</label>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setImage(e.target.files?.[0] ?? null)}
            className="border px-3 py-2 rounded-lg w-full focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="col-span-2">
          <button
            type="submit"
            className="bg-blue-600 text-white w-full py-3 rounded-xl font-medium hover:bg-blue-700 transition"
          >
            Add Product
          </button>
        </div>

      </form>
    </div>
  );
}

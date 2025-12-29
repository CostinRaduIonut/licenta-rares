"use client";

import { useEffect, useState } from "react";

type Props = {
  onProductAdded: () => void;
};

const AddProductForm = ({ onProductAdded }: Props) => {
  const [denumireProdus, setDenumireProdus] = useState("");
  const [pret, setPret] = useState<number>(0);
  const [descriere, setDescriere] = useState("");
  const [ingrediente, setIngrediente] = useState("");
  const [categorie, setCategorie] = useState("");

  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [token, setToken] = useState<string | null>(null);
  useEffect(() => {
    const savedToken = localStorage.getItem("token");
    setToken(savedToken);
    console.log("Token la încărcare formular:", savedToken);
  }, []);
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData();
    formData.append("denumireProdus", denumireProdus);
    formData.append("pret", pret.toString());
    formData.append("descriere", descriere);
    formData.append("ingrediente", ingrediente);
    formData.append("categorie", categorie);

    if (file) formData.append("image", file);

    try {
      const res = await fetch("http://localhost:3000/products", {
        method: "POST",
        headers: {
          'Authorization': `Bearer ${token}`,
        },
        body: formData,
      });

      if (!res.ok) throw new Error("Eroare la adaugarea produsului");

      // resetează formularul
      setDenumireProdus("");
      setPret(0);
      setDescriere("");
      setIngrediente("");
      setCategorie("");
      setFile(null);

      // apel optional callback
      if (onProductAdded) onProductAdded();
    } catch (err) {
      console.error(err);
      alert("A apărut o eroare la adăugarea produsului.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="py-10 px-4 ">
      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-3 border p-4 rounded shadow max-w-md mx-auto"
      >
        <input
          type="text"
          placeholder="Denumire produs"
          value={denumireProdus}
          onChange={(e) => setDenumireProdus(e.target.value)}
          className="border p-2"
          required
        />
        <input
          type="number"
          placeholder="Preț"
          value={pret}
          onChange={(e) => setPret(Number(e.target.value))}
          className="border p-2"
          required
        />
        <textarea
          placeholder="Descriere"
          value={descriere}
          onChange={(e) => setDescriere(e.target.value)}
          className="border p-2"
        />
        <textarea
          placeholder="Ingrediente"
          value={ingrediente}
          onChange={(e) => setIngrediente(e.target.value)}
          className="border p-2"
        />
        <textarea
          placeholder="Categorie"
          value={categorie}
          onChange={(e) => setCategorie(e.target.value)}
          className="border p-2"
        />
        <input
          type="file"
          accept="image/*"
          onChange={(e) => setFile(e.target.files?.[0] || null)}
          className="border p-2"
        />
        <button
          type="submit"
          disabled={loading}
          className="bg-orange-900 text-white px-4 py-2 rounded disabled:opacity-50"
        >
          {loading ? "Se încarcă..." : "Adaugă Produs"}
        </button>
      </form>
    </section>
  );
};

export default AddProductForm;

"use client";
import React, { useState } from "react";

const ContactForm: React.FC = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [status, setStatus] = useState<null | "success" | "error">(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const res = await fetch(`http://localhost:3000/mailer`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setStatus("success");
        setFormData({ name: "", email: "", subject: "", message: "" });
      } else {
        throw new Error("Eroare la trimiterea mesajului");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <section className="bg-white py-12 px-6 md:px-0">
      <div className="max-w-3xl mx-auto text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-2">
          Trimite-ne un mesaj
        </h2>
        <p className="text-gray-600">
          Completează formularul de mai jos și te vom contacta în cel mai scurt timp.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="max-w-3xl mx-auto bg-gray-50 shadow-md rounded-2xl p-8 space-y-6"
      >
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label className="block text-left text-gray-700 mb-2 font-medium">
              Nume complet
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full border border-gray-300 rounded-xl p-3 focus:ring-2 focus:ring-orange-400 outline-none"
            />
          </div>
          <div>
            <label className="block text-left text-gray-700 mb-2 font-medium">
              Adresă de email
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full border border-gray-300 rounded-xl p-3 focus:ring-2 focus:ring-orange-400 outline-none"
            />
          </div>
        </div>

        <div>
          <label className="block text-left text-gray-700 mb-2 font-medium">
            Subiect
          </label>
          <input
            type="text"
            name="subject"
            value={formData.subject}
            onChange={handleChange}
            required
            className="w-full border border-gray-300 rounded-xl p-3 focus:ring-2 focus:ring-orange-400 outline-none"
          />
        </div>

        <div>
          <label className="block text-left text-gray-700 mb-2 font-medium">
            Mesaj
          </label>
          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            rows={5}
            required
            className="w-full border border-gray-300 rounded-xl p-3 focus:ring-2 focus:ring-orange-400 outline-none"
          />
        </div>

        <button
          type="submit"
          className="bg-orange-900 text-white font-regular px-4 py-2 rounded text-white shadow-md transition-all duration-300 hover:bg-gray-900"
        >
          Trimite mesajul
        </button>

        {status === "success" && (
          <p className="text-green-600 text-center mt-4">
            Mesajul tău a fost trimis cu succes!
          </p>
        )}
        {status === "error" && (
          <p className="text-red-600 text-center mt-4">
            A apărut o eroare. Te rugăm să încerci din nou.
          </p>
        )}
      </form>
    </section>
  );
};

export default ContactForm;

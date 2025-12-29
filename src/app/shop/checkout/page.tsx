"use client";
import { useCart } from "@/components/cart-context";
import NewNav from "@/components/nav";
import { Footer } from "@/components";
import { useState } from "react";
import router from "next/router";
import { useRouter } from "next/navigation";

export default function CheckoutPage() {
  const { cart, clearCart } = useCart();
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    zip: "",
  });
  const router = useRouter();

  const [paymentMethod, setPaymentMethod] = useState("card");

  const subtotal = cart.reduce(
    (sum, item) => sum + item.pret * item.quantity,
    0
  );
  const shipping = 6.0;
  const tax = 5.0;
  const total = subtotal + shipping + tax;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const token = localStorage.getItem("token");
    if (!token) {
      alert("Trebuie să fii logat pentru a plasa o comandă!");
      return;
    }

    try {
      const decoded = JSON.parse(atob(token.split(".")[1]));
      const userId = decoded.id || decoded.userId;

      const comanda = {
        userId,
        products: cart.map((item) => ({
          productId: item.id,
          quantity: item.quantity,
          price: item.pret,
        })),
        total,
        deliveryDetails: formData,
        paymentMethod,
      };

      const res = await fetch("http://localhost:3000/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(comanda),
      });

      if (!res.ok) {
        throw new Error("Eroare la trimiterea comenzii");
      }

      clearCart();
      router.push("/shop/checkout/success");
    } catch (err) {
      console.error(err);
      alert("Eroare la trimiterea comenzii");
    }
  };

  return (
    <>
      <NewNav />
      <div className="bg-white min-h-screen flex flex-col items-center justify-center">
        <div className="flex max-md:flex-col gap-12 max-lg:gap-4 h-full px-4 pt-24">
          <div className="bg-gray-100 md:h-screen md:sticky md:top-0 md:min-w-[370px]">
            <div className="relative h-full">
              <div className="px-6 py-8 md:overflow-auto md:h-screen">
                <div className="space-y-4">
                  {cart.map((item) => (
                    <div key={item.id} className="flex items-start gap-4">
                      <div className="w-24 h-24 flex p-3 shrink-0 bg-white rounded-md">
                        {item.image && (
                          <img
                            src={`http://localhost:3000/${item.image}`}
                            className="w-full object-contain"
                            alt={item.denumireProdus}
                          />
                        )}
                      </div>
                      <div className="w-full">
                        <h3 className="text-sm text-slate-900 font-semibold">
                          {item.denumireProdus}
                        </h3>
                        <ul className="text-xs text-slate-900 space-y-2 mt-3">
                          <li className="flex flex-wrap gap-4">
                            Quantity{" "}
                            <span className="ml-auto">{item.quantity}</span>
                          </li>
                          <li className="flex flex-wrap gap-4">
                            Total Price{" "}
                            <span className="ml-auto font-semibold">
                              {(item.pret * item.quantity).toFixed(2)} RON
                            </span>
                          </li>
                        </ul>
                      </div>
                    </div>
                  ))}
                </div>

                <hr className="border-gray-300 my-8" />
                <div>
                  <ul className="text-slate-500 font-medium space-y-4">
                    <li className="flex flex-wrap gap-4 text-sm">
                      Subtotal{" "}
                      <span className="ml-auto font-semibold text-slate-900">
                        {subtotal.toFixed(2)} RON
                      </span>
                    </li>
                    <li className="flex flex-wrap gap-4 text-sm">
                      Shipping{" "}
                      <span className="ml-auto font-semibold text-slate-900">
                        {shipping.toFixed(2)} RON
                      </span>
                    </li>
                    <li className="flex flex-wrap gap-4 text-sm">
                      Tax{" "}
                      <span className="ml-auto font-semibold text-slate-900">
                        {tax.toFixed(2)} RON
                      </span>
                    </li>
                    <hr className="border-slate-300" />
                    <li className="flex flex-wrap gap-4 text-[15px] font-semibold text-slate-900">
                      Total{" "}
                      <span className="ml-auto">{total.toFixed(2)} RON</span>
                    </li>
                  </ul>

                  <div className="mt-8">
                    <button
                      type="button"
                      onClick={handleSubmit}
                      className="bg-orange-900 text-white px-4 py-2 rounded text-white font-regular shadow-md transition-all duration-300 hover:bg-gray-900"
                    >
                      Complete Purchase
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="max-w-4xl w-full h-max rounded-md px-4 py-8 max-md:-order-1">
            <form onSubmit={handleSubmit}>
              <div>
                <h2 className="text-xl text-slate-900 font-semibold mb-6">
                  Delivery Details
                </h2>
                <div className="grid lg:grid-cols-2 gap-y-6 gap-x-4">
                  <div>
                    <label className="text-sm text-slate-900 font-medium block mb-2">
                      First Name
                    </label>
                    <input
                      type="text"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleChange}
                      placeholder="Enter First Name"
                      required
                      className="px-4 py-2.5 bg-white border border-gray-400 text-slate-900 w-full text-sm rounded-md focus:outline-blue-600"
                    />
                  </div>
                  <div>
                    <label className="text-sm text-slate-900 font-medium block mb-2">
                      Last Name
                    </label>
                    <input
                      type="text"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleChange}
                      placeholder="Enter Last Name"
                      required
                      className="px-4 py-2.5 bg-white border border-gray-400 text-slate-900 w-full text-sm rounded-md focus:outline-blue-600"
                    />
                  </div>
                  <div>
                    <label className="text-sm text-slate-900 font-medium block mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Enter Email"
                      required
                      className="px-4 py-2.5 bg-white border border-gray-400 text-slate-900 w-full text-sm rounded-md focus:outline-blue-600"
                    />
                  </div>
                  <div>
                    <label className="text-sm text-slate-900 font-medium block mb-2">
                      Phone No.
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="Enter Phone No."
                      required
                      className="px-4 py-2.5 bg-white border border-gray-400 text-slate-900 w-full text-sm rounded-md focus:outline-blue-600"
                    />
                  </div>
                  <div>
                    <label className="text-sm text-slate-900 font-medium block mb-2">
                      Address Line
                    </label>
                    <input
                      type="text"
                      name="address"
                      value={formData.address}
                      onChange={handleChange}
                      placeholder="Enter Address Line"
                      required
                      className="px-4 py-2.5 bg-white border border-gray-400 text-slate-900 w-full text-sm rounded-md focus:outline-blue-600"
                    />
                  </div>
                  <div>
                    <label className="text-sm text-slate-900 font-medium block mb-2">
                      City
                    </label>
                    <input
                      type="text"
                      name="city"
                      value={formData.city}
                      onChange={handleChange}
                      placeholder="Enter City"
                      required
                      className="px-4 py-2.5 bg-white border border-gray-400 text-slate-900 w-full text-sm rounded-md focus:outline-blue-600"
                    />
                  </div>
                  <div>
                    <label className="text-sm text-slate-900 font-medium block mb-2">
                      State
                    </label>
                    <input
                      type="text"
                      name="state"
                      value={formData.state}
                      onChange={handleChange}
                      placeholder="Enter State"
                      required
                      className="px-4 py-2.5 bg-white border border-gray-400 text-slate-900 w-full text-sm rounded-md focus:outline-blue-600"
                    />
                  </div>
                  <div>
                    <label className="text-sm text-slate-900 font-medium block mb-2">
                      Zip Code
                    </label>
                    <input
                      type="text"
                      name="zip"
                      value={formData.zip}
                      onChange={handleChange}
                      placeholder="Enter Zip Code"
                      required
                      className="px-4 py-2.5 bg-white border border-gray-400 text-slate-900 w-full text-sm rounded-md focus:outline-blue-600"
                    />
                  </div>
                </div>
              </div>

              <div className="mt-12">
                <h2 className="text-xl text-slate-900 font-semibold mb-6">
                  Payment
                </h2>
                <div className="grid gap-4 lg:grid-cols-2">
                  <div className="bg-gray-100 p-4 rounded-md border border-gray-300 max-w-sm">
                    <div className="flex items-center">
                      <input
                        type="radio"
                        name="method"
                        className="w-5 h-5 cursor-pointer"
                        id="card"
                        checked={paymentMethod === "card"}
                        onChange={() => setPaymentMethod("card")}
                      />
                      <label
                        htmlFor="card"
                        className="ml-4 flex gap-2 cursor-pointer"
                      >
                        <img
                          src="https://readymadeui.com/images/visa.webp"
                          className="w-12"
                          alt="visa"
                        />
                        <img
                          src="https://readymadeui.com/images/american-express.webp"
                          className="w-12"
                          alt="amex"
                        />
                        <img
                          src="https://readymadeui.com/images/master.webp"
                          className="w-12"
                          alt="master"
                        />
                      </label>
                    </div>
                    <p className="mt-4 text-sm text-slate-500 font-medium">
                      Pay with your debit or credit card
                    </p>
                  </div>
                  <div className="bg-gray-100 p-4 rounded-md border border-gray-300 max-w-sm">
                    <div className="flex items-center">
                      <input
                        type="radio"
                        name="method"
                        className="w-5 h-5 cursor-pointer"
                        id="paypal"
                        checked={paymentMethod === "paypal"}
                        onChange={() => setPaymentMethod("paypal")}
                      />
                      <label
                        htmlFor="paypal"
                        className="ml-4 flex gap-2 cursor-pointer"
                      >
                        <img
                          src="https://readymadeui.com/images/paypal.webp"
                          className="w-20"
                          alt="paypal"
                        />
                      </label>
                    </div>
                    <p className="mt-4 text-sm text-slate-500 font-medium">
                      Pay with your PayPal account
                    </p>
                  </div>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}

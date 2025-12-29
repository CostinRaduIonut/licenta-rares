"use client";

import React from "react";
import { Typography } from "@material-tailwind/react";
import { UserIcon } from "@heroicons/react/24/solid";
import TestimonialCard from "../components/testimonial-card";

const TESTIMONIALS = [
  {
    feedback:
      "Prăjiturile sunt delicioase și mereu proaspete! Livrarea online a fost rapidă și comanda mea a ajuns perfect ambalată.",
    client: "Ana Popescu",
    title: "Client fidel",
    img: "https://randomuser.me/api/portraits/women/65.jpg",
  },
  {
    feedback:
      "Îmi place că toate produsele sunt bio și de calitate. Aplicația magazinului online este ușor de folosit și am găsit tot ce mi-am dorit.",
    client: "Ioan Ionescu",
    title: "Client mulțumit",
    img: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    feedback:
      "Am comandat prăjituri pentru petrecerea copiilor și au fost un succes total. Recomand această cofetărie tuturor!",
    client: "Maria Georgescu",
    title: "Client recurent",
    img: "https://randomuser.me/api/portraits/women/44.jpg",
  },
];

export function Testimonials() {
  return (
    <section className="px-10 !py-20">
      <div className="container mx-auto">
        <div className="mb-20 flex w-full flex-col items-center">
          <div className="mb-10 flex h-12 w-12 items-center justify-center rounded-lg bg-orange-600 text-white ">
            <UserIcon className="h-6 w-6" />
          </div>
          <Typography variant="h2" color="blue-gray" className="mb-2">
            Ce spun clienții noștri
          </Typography>
          <Typography
            variant="lead"
            className="mb-10 max-w-3xl text-center !text-gray-600"
          >
            Descoperă părerile clienților noștri mulțumiți despre prăjituri delicioase,
            livrări rapide și experiența plăcută în magazinul nostru online.
          </Typography>
        </div>
        <div className="grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-3 lg:px-20">
          {TESTIMONIALS.map((props, key) => (
            <TestimonialCard key={key} {...props} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Testimonials;

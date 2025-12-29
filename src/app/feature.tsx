"use client";

import React from "react";
import { Typography } from "@material-tailwind/react";

import {
  CursorArrowRaysIcon,
  HeartIcon,
  LightBulbIcon,
  LockClosedIcon,
} from "@heroicons/react/24/solid";

import FeatureCard from "../components/feature-card";

const FEATURES = [
  {
    icon: CursorArrowRaysIcon,
    title: "Gestionare Comenzi Online",
    children:
      "Urmărește toate comenzile primite prin magazinul online, vezi statusul lor și notifică clienții automat despre stadiul comenzii.",
  },
  {
    icon: HeartIcon,
    title: "Catalog Produse",
    children:
      "Adaugă, modifică și organizează produsele disponibile în magazinul online, cu poze, descrieri și prețuri actualizate în timp real.",
  },
  {
    icon: LockClosedIcon,
    title: "Plăți și Siguranță",
    children:
      "Acceptă plăți online securizate prin card sau alte metode, cu protecția datelor clienților și a tranzacțiilor integrate în aplicație.",
  },
  {
    icon: LightBulbIcon,
    title: "Promoții și Notificări",
    children:
      "Configurează reduceri și oferte speciale, trimite notificări clienților despre noutăți și produse noi pentru a crește vânzările online.",
  },
];

export function Features() {
  return (
    <section className="py-28 px-4">
      <div className="container mx-auto mb-20 text-center">
        <Typography {...({} as any)} color="blue-gray" className="mb-2 font-bold uppercase">
          Magazin Online Cofetărie
        </Typography>
        <Typography {...({} as any)} variant="h1" color="blue-gray" className="mb-4">
          Vinde Produse Online Rapid și Simplu
        </Typography>
        <Typography
          {...({} as any)}
          variant="lead"
          className="mx-auto w-full px-4 !text-gray-500 lg:w-11/12 lg:px-8 "
        >
          Transformă cofetăria ta într-un magazin online complet. Gestionarea produselor, comenzilor și plăților este intuitivă, astfel încât să te concentrezi pe deserturi delicioase pentru clienți.
        </Typography>
      </div>
      <div className="container mx-auto grid max-w-6xl grid-cols-1 gap-4 gap-y-12 md:grid-cols-2">
        {FEATURES.map((props, idx) => (
          <FeatureCard key={idx} {...props} />
        ))}
      </div>
    </section>
  );
}

export default Features;

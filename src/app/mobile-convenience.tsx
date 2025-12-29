"use client";

import React from "react";
import Image from "next/image";
import InfoCard from "@/components/info-card";
import { Typography } from "@material-tailwind/react";

const OPTIONS = [
  {
    title: "200+",
    description: "Prăjituri vândute pe zi",
  },
  {
    title: "100%",
    description: "Ingrediente bio",
  },
  {
    title: "50+",
    description: "Sortimente de prăjituri",
  },
  {
    title: "5/5",
    description: "Recenzii clienți",
  },
];

export function Achievements() {
  return (
    <section className="py-20 px-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto items-center">
        <Image
          width={256}
          height={256}
          src="https://images.unsplash.com/photo-1600891964599-f61ba0e24092?auto=format&fit=crop&w=256&q=80"
          className="col-span-1 w-1/2 mx-auto lg:w-10/12"
          alt="cofetarie"
        />
        <div className="col-span-1 mx-auto max-w-lg px-4 lg:px-0">
          <Typography
            {...({} as any)}
            variant="h2"
            color="blue-gray"
            className="mb-4"
          >
            Cofetăria Noastră În Cifre
          </Typography>
          <Typography
            {...({} as any)}
            variant="lead"
            className="mb-5 px-4 text-left text-xl !text-gray-500 lg:px-0"
          >
            Ne mândrim cu deserturile noastre delicioase și cu satisfacția
            clienților. Iată câteva realizări care ne definesc!
          </Typography>

          <div className="col-span-2 grid gap-5 grid-cols-2">
            {OPTIONS.map(({ title, description }) => (
              <InfoCard key={title} title={title}>
                {description}
              </InfoCard>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Achievements;

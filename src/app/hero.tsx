"use client";

import Image from "next/image";
import { Button, Typography } from "@material-tailwind/react";

type HeroProps = {
  title: string;
  subtitle: string;
  ctaTitle: string;
  appStoreText: string;
  googlePlayText: string;
  secondaryTitle: string;
  secondaryText: string;
};

const Hero = ({
  title = "",
  subtitle = "",
  ctaTitle = "",
  appStoreText = "",
  googlePlayText = "",
  secondaryTitle = "",
  secondaryText = "",
}: HeroProps) => {
  return (
    <div className="relative min-h-screen w-full">
      <header className="grid !min-h-[49rem] bg-gradient-to-r from-yellow-800 via-amber-900 to-brown-900 px-8">
        <div className="container mx-auto mt-32 grid h-full w-full grid-cols-1 place-items-center lg:mt-14 lg:grid-cols-2">
          <div className="col-span-1">
            <Typography
              variant="h1"
              color="white"
              className="mb-4 font-extrabold"
            >
              {title}
            </Typography>
            <Typography
              variant="lead"
              className="mb-7 text-white/90 md:pr-16 xl:pr-28"
            >
              {subtitle}
            </Typography>
            <Typography className="mb-4" color="white" variant="h6">
              {ctaTitle}
            </Typography>
            <div className="flex flex-col gap-2 md:mb-2 md:w-10/12 md:flex-row">
              <Button
                size="lg"
                color="white"
                className="flex justify-center items-center gap-3 shadow-lg"
              >
                <Image
                  width={256}
                  height={256}
                  src="/logos/logo-apple.png"
                  alt="apple"
                  className="w-6 h-6"
                />
                {appStoreText}
              </Button>
              <Button
                size="lg"
                color="white"
                className="flex justify-center items-center gap-3 shadow-lg"
              >
                <Image
                  width={256}
                  height={256}
                  src="/logos/logo-google.png"
                  alt="google"
                  className="w-6 h-6"
                />
                {googlePlayText}
              </Button>
            </div>
          </div>

          <Image
            src="/image/tort.png"
            alt="bakery app"
            width={500}
            height={240}
            className="col-span-1 my-24 w-2/3 h-auto mx-auto max-h-[36rem] md:max-h-[42rem] lg:max-h-[46rem]-translate-y-24 lg:translate-y-0
  "
          />
        </div>
      </header>

      <div className="mx-8 lg:mx-16 -mt-24 rounded-xl bg-white p-5 md:p-14 shadow-md">
        <div>
          <Typography variant="h3" color="blue-gray" className="mb-3">
            {secondaryTitle}
          </Typography>
          <Typography
            variant="paragraph"
            className="font-normal !text-gray-600 lg:w-5/12"
          >
            {secondaryText}
          </Typography>
        </div>
      </div>
    </div>
  );
};

export default Hero;

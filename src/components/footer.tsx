"use client";
import Image from "next/image";
import { Typography, IconButton, Button } from "@material-tailwind/react";
import { menulinks, shoplinks, userlinks } from "./links";
const LINKS = ["Shop", "User account", "Blog", "Pricing"];
const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="mt-10 bg-gray-900 px-8 pt-12">
      <div className="container mx-auto">
        <div className="flex flex-wrap justify-center gap-8 md:justify-between">
          <div className="text-center md:text-left">
            <Typography
              as="a"
              href="/"
              target="_self"
              variant="h5"
              color="white"
              className="mb-4"
            >
              SweetDesk
            </Typography>
            <Typography color="white" className="mb-12 font-normal">
              Your sweet app
            </Typography>
            <ul className="flex flex-wrap items-center justify-center md:justify-start gap-x-4 gap-y-2">
              {menulinks.map((link) => (
                <li key={link.url}>
                  <Typography
                    as="a"
                    href={link.url}
                    color="white"
                    className="py-1 font-medium transition-colors"
                  >
                    {link.label || "Link"}
                  </Typography>
                </li>
              ))}
            </ul>
          </div>
          <div className="mt-8 w-full md:mt-0 md:w-auto">
            <Typography variant="h6" color="white" className="mb-3">
              User Account
            </Typography>
            <div className="flex flex-col gap-2">
              {userlinks.map((link) => (
                <Typography
                  as="a"
                  color="white"
                  target="_self"
                  className=""
                  key={link.url}
                  href={link.url}
                >
                  {link.label || "Link"}
                </Typography>
              ))}
            </div>
          </div>
        </div>
        <div className="mt-16 flex flex-wrap items-center justify-center gap-y-4 gap-x-8 border-t border-gray-700 py-7 md:justify-between">
          <Typography
            color="white"
            className="text-center font-normal opacity-75"
          >
            &copy; {CURRENT_YEAR} Rares Oana
          </Typography>

          <div className="flex gap-2">
            <IconButton variant="text" color="white">
              <i className="fa-brands fa-twitter text-2xl not-italic opacity-75"></i>
            </IconButton>
            <IconButton variant="text" color="white">
              <i className="fa-brands fa-linkedin text-2xl not-italic opacity-75"></i>
            </IconButton>
            <IconButton variant="text" color="white">
              <i className="fa-brands fa-facebook text-2xl not-italic opacity-75"></i>
            </IconButton>
            <IconButton variant="text" color="white">
              <i className="fa-brands fa-github text-2xl not-italic opacity-75"></i>
            </IconButton>
            <IconButton variant="text" color="white">
              <i className="fa-brands fa-dribbble text-2xl not-italic opacity-75"></i>
            </IconButton>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;

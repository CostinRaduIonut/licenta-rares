"use client";
import React, { useState, useEffect } from "react";
import {
  Navbar as MTNavbar,
  Collapse,
  IconButton,
  Typography,
  Button,
  Menu,
  MenuHandler,
  MenuList,
  MenuItem,
} from "@material-tailwind/react";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";
import { menulinks, userlinks } from "./links";
import userLogout from "@/app/auth/api";
import { useRouter } from "next/navigation";
import { jwtDecode } from "jwt-decode";

interface NavItemProps {
  children: React.ReactNode;
  href?: string;
}
function NavItem({ children, href }: NavItemProps) {
  return (
    <li>
      <Typography
        as="a"
        href={href || "#"}
        variant="small"
        className="font-medium text-gray-900 hover:text-orange-900 transition"
      >
        {children}
      </Typography>
    </li>
  );
}

export function NewNav() {
  const [open, setOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const router = useRouter();
  const [isAdmin, setIsAdmin] = useState(false);

  function handleOpen() {
    setOpen((cur) => !cur);
  }
  React.useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) return;
    const decoded: any = jwtDecode(token);

    if (token) {
      setIsLoggedIn(true);
      try {
        setIsAdmin(decoded.role === "admin");
      } catch (err) {
        console.error("Invalid token");
      }
    }
  }, []);
  useEffect(() => {
    const token = localStorage.getItem("token");
    setIsLoggedIn(!!token);
  }, []);

  useEffect(() => {
    const resize = () => window.innerWidth >= 960 && setOpen(false);
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, []);

  return (
    <MTNavbar
      fullWidth
      color="white"
      shadow={true}
      className="fixed top-0 z-50 border-b border-gray-200"
    >
      <div className="container mx-auto flex items-center justify-between">
        <Typography
          as="a"
          href="/"
          variant="h6"
          className="text-gray-900 font-bold"
        >
          SweetDesk
        </Typography>

        <ul className="ml-10 hidden lg:flex items-center gap-6 text-gray-900">
          {menulinks.map((link) => (
            <NavItem key={link.url} href={link.url}>
              {link.label}
            </NavItem>
          ))}
          {isAdmin && <NavItem href="/admin">Admin</NavItem>}
        </ul>

        <div className="hidden lg:flex gap-3 items-center">
          <IconButton variant="text" color="gray" size="sm">
            <a href="/shop/cart">
              <i className="fa-solid fa-cart-shopping text-base" />
            </a>
          </IconButton>

          <Menu placement="bottom-end">
            <MenuHandler>
              <Button color="gray" size="sm">
                Account
              </Button>
            </MenuHandler>
            <MenuList>
              {userlinks.map((link) => (
                <MenuItem key={link.url}>
                  <a href={link.url}>{link.label}</a>
                </MenuItem>
              ))}
              {isLoggedIn && (
                <MenuItem>
                  <button
                    onClick={() => {
                      userLogout();
                      router.push("/login");
                    }}
                    className="w-full text-left"
                  >
                    Logout
                  </button>
                </MenuItem>
              )}
            </MenuList>
          </Menu>
        </div>

        <IconButton
          variant="text"
          color="gray"
          onClick={handleOpen}
          className="ml-auto inline-block lg:hidden"
        >
          {open ? (
            <XMarkIcon strokeWidth={2} className="h-6 w-6" />
          ) : (
            <Bars3Icon strokeWidth={2} className="h-6 w-6" />
          )}
        </IconButton>
      </div>

      <Collapse open={open}>
        <div className="container mx-auto mt-4 bg-white px-6 py-4 rounded-lg shadow-sm">
          <ul className="flex flex-col gap-4 text-gray-900">
            {menulinks.map((link) => (
              <NavItem key={link.url} href={link.url}>
                {link.label}
              </NavItem>
            ))}
            {isAdmin && <NavItem href="/admin">Admin</NavItem>}
          </ul>

          <div className="mt-4 flex flex-col gap-2">
            <IconButton variant="text" color="gray" size="sm">
              <a href="/shop/cart">
                <i className="fa-solid fa-cart-shopping text-base" />
              </a>
            </IconButton>

            <Menu placement="bottom-end">
              <MenuHandler>
                <Button color="gray" size="sm" variant="outlined">
                  Account
                </Button>
              </MenuHandler>
              <MenuList>
                {userlinks.map((link) => (
                  <MenuItem key={link.url}>
                    <a href={link.url}>{link.label}</a>
                  </MenuItem>
                ))}
                {isLoggedIn && (
                  <MenuItem>
                    <button
                      onClick={() => {
                        userLogout();
                        router.push("/login");
                      }}
                      className="w-full text-left"
                    >
                      Logout
                    </button>
                  </MenuItem>
                )}
              </MenuList>
            </Menu>
          </div>
        </div>
      </Collapse>
    </MTNavbar>
  );
}

export default NewNav;

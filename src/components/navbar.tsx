"use client";
import React, { useState } from "react";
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
import { menulinks, userlinks, shoplinks } from "./links";
import { Router, useRouter } from "next/router";
import userLogout from "@/app/auth/api";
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
        target="_self"
        variant="small"
        className="font-medium"
      >
        {children}
      </Typography>
    </li>
  );
}

export function Navbar() {
  const [open, setOpen] = React.useState(false);
  const [isScrolling, setIsScrolling] = React.useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [authChecked, setAuthChecked] = useState(false);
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
  React.useEffect(() => {
    const token = localStorage.getItem("token");
    setIsLoggedIn(!!token);
    setAuthChecked(true);
  }, []);

  React.useEffect(() => {
    window.addEventListener(
      "resize",
      () => window.innerWidth >= 960 && setOpen(false)
    );
  }, []);

  React.useEffect(() => {
    function handleScroll() {
      setIsScrolling(window.scrollY > 0);
    }
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <MTNavbar
      fullWidth
      shadow={false}
      blurred={false}
      color={isScrolling ? "white" : "transparent"}
      className="fixed top-0 z-50 border-0"
    >
      <div className="container mx-auto flex items-center justify-between">
        <Typography
          as="a"
          href="/"
          target="_self"
          variant="h6"
          color={isScrolling ? "gray" : "white"}
        >
          SweetDesk
        </Typography>
        <ul
          className={`ml-10 hidden items-center gap-6 lg:flex ${
            isScrolling ? "text-gray-900" : "text-white"
          }`}
        >
          {menulinks.map((link) => (
            <NavItem key={link.url} href={link.url}>
              {link.label}
            </NavItem>
          ))}
          {isAdmin && <NavItem href="/admin">Admin</NavItem>}
        </ul>

        <div className="hidden gap-2 lg:flex lg:items-center">
          <IconButton
            variant="text"
            color={isScrolling ? "gray" : "white"}
            size="sm"
          >
            <a href="/shop/cart">
              <i className="fa-solid fa-cart-shopping text-base" />
            </a>{" "}
          </IconButton>

          <Menu placement="bottom-end">
            <MenuHandler>
              <Button color={isScrolling ? "gray" : "white"} size="sm">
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
          color={isScrolling ? "gray" : "white"}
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
        <div className="container mx-auto mt-4 rounded-lg border-t border-blue-gray-50 bg-white px-6 py-5">
          <ul className="flex flex-col gap-4 text-blue-gray-900">
            {menulinks.map((link) => (
              <NavItem key={link.url} href={link.url}>
                {link.label}
              </NavItem>
            ))}
            {isAdmin && <NavItem href="/admin">Admin</NavItem>}
          </ul>

          <div className="mt-4 flex flex-col gap-2">
            <IconButton variant="text" color="gray" size="sm">
              <i className="fa-brands fa-twitter text-base" />
            </IconButton>
            <IconButton variant="text" color="gray" size="sm">
              <i className="fa-brands fa-facebook text-base" />
            </IconButton>
            <IconButton variant="text" color="gray" size="sm">
              <a href="/shop/cart">
                <i className="fa-solid fa-cart-shopping text-base" />
              </a>{" "}
            </IconButton>

            <Menu placement="bottom-end">
              <MenuHandler>
                <Button color="gray" size="sm">
                  Account
                </Button>
              </MenuHandler>
              <MenuList>
                {userlinks.map((link) => (
                  <NavItem key={link.url} href={link.url}>
                    {link.label}
                  </NavItem>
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

export default Navbar;

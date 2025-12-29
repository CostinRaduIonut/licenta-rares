export interface Link {
  label: string;
  url: string;
}

export const menulinks: Link[] = [
  { label: "Home", url: "/" },
  { label: "Shop", url: "/shop" },
  { label: "Contact", url: "/contact" },
];

export const userlinks: Link[] = [
  { label: "Login", url: "/auth/login" },
  { label: "Register", url: "/auth/register" },
  { label: "Account", url: "/auth/me" },
];

export const shoplinks: Link[] = [
  { label: "Shop", url: "/shop" },
  { label: "Cart", url: "/shop/cart" },
  { label: "Checkout", url: "/shop/checkout" },
  { label: "Product", url: "/shop/product/${id}" },
];

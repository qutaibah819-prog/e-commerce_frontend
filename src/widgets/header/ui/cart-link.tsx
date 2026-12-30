"use client";

import {
  CART_UPDATED_EVENT,
  getItemsCart,
} from "@/_pages/carts/action/getCartItems";
import { useEffect, useState } from "react";
import { ShoppingCart } from "lucide-react";
import Link from "next/link";

export function CartLink() {
  const [itemCount, setItemCount] = useState(0);

  useEffect(() => {
    const updateItemCount = () => {
      setItemCount(
        getItemsCart().reduce((total, item) => total + item.quantity, 0),
      );
    };

    updateItemCount();
    window.addEventListener(CART_UPDATED_EVENT, updateItemCount);
    return () => window.removeEventListener(CART_UPDATED_EVENT, updateItemCount);
  }, []);

  return (
    <Link
      href="/carts"
      aria-label={`Cart${itemCount ? `, ${itemCount} items` : ""}`}
      className="  hover:text-blue-600"
    >
      <span className="relative">
        <ShoppingCart className="h-8 w-8" aria-hidden="true" />
        {itemCount > 0 && (
          <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#170F49] px-1 text-xs font-bold text-white">
            {itemCount}
          </span>
        )}
      </span>
    </Link>
  );
}

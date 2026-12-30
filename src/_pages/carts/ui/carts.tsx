"use client";

import {
  CART_UPDATED_EVENT,
  CartItem,
  getItemsCart,
} from "@/_pages/carts/action/getCartItems";
import { updateCart } from "@/_pages/carts/action/addTocart";
import { Button } from "@/shared";
import { SafeImage } from "@/shared/ui/safeImage";
import { Minus, Plus, Trash2 } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

const Carts = () => {
  const [items, setItems] = useState<CartItem[]>([]);

  useEffect(() => {
    const syncItems = () => setItems(getItemsCart());

    syncItems();
    window.addEventListener(CART_UPDATED_EVENT, syncItems);
    return () => window.removeEventListener(CART_UPDATED_EVENT, syncItems);
  }, []);

  const subtotal = items.reduce(
    (total, item) => total + (item.price ?? 0) * item.quantity,
    0,
  );

  return (
    <section className="mx-auto w-full max-w-5xl px-5 py-12 md:px-10">
      <h1 className="mb-8 text-3xl font-bold text-[#170F49]">Shopping cart</h1>

      {items.length === 0 ? (
        <div className="rounded-2xl border border-gray-200 bg-white p-8 text-center">
          <p className="mb-5 text-gray-600">Your cart is empty.</p>
          <Link
            href="/"
            className="inline-flex items-center justify-center rounded-full border border-transparent bg-[#6C63FF] px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#5A52D5]"
          >
            Continue shopping
          </Link>
        </div>
      ) : (
        <div className="grid gap-8 lg:grid-cols-[1fr_320px]">
          <ul className="space-y-4">
            {items.map((item) => (
              <li
                key={item.id}
                className="flex flex-wrap items-center gap-4 rounded-2xl border border-gray-200 bg-white p-4"
              >
                <div className="relative h-24 w-24 shrink-0 rounded-xl bg-gray-50 p-2">
                  <SafeImage
                    src={item.imageUrl}
                    alt={item.nameProduct}
                    className="object-contain"
                    fill
                  />
                </div>
                <div className="min-w-40 flex-1">
                  <h2 className="font-semibold text-gray-900">
                    {item.nameProduct}
                  </h2>
                  <p className="mt-1 text-sm text-gray-500">
                    {item.price === undefined
                      ? "Price unavailable"
                      : `$${item.price.toFixed(2)}`}
                  </p>
                </div>
                <div className="flex items-center gap-3 rounded-full border border-[#6C63FF]/50 px-3 py-2">
                  <button
                    type="button"
                    aria-label={`Decrease ${item.nameProduct} quantity`}
                    onClick={() => updateCart(item.id, item.quantity - 1)}
                    className="text-[#6C63FF]"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="min-w-4 text-center text-sm">
                    {item.quantity}
                  </span>
                  <button
                    type="button"
                    aria-label={`Increase ${item.nameProduct} quantity`}
                    onClick={() => updateCart(item.id, item.quantity + 1)}
                    className="text-[#6C63FF]"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
                <button
                  type="button"
                  aria-label={`Remove ${item.nameProduct} from cart`}
                  onClick={() => updateCart(item.id, 0)}
                  className="text-gray-500 transition-colors hover:text-red-600"
                >
                  <Trash2 className="h-5 w-5" />
                </button>
              </li>
            ))}
          </ul>

          <aside className="h-fit rounded-2xl border border-gray-200 bg-white p-6">
            <h2 className="mb-5 text-xl font-bold text-[#170F49]">
              Order summary
            </h2>
            <div className="mb-6 flex justify-between text-gray-700">
              <span>Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <Link href={'/checkout'}>
                        <Button className="w-full">Complete purchase</Button>

            </Link>
          </aside>
        </div>
      )}
    </section>
  );
};

export default Carts;

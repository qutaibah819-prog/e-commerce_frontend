"use client";

import {
  CART_UPDATED_EVENT,
  getItemsCart,
} from "@/_pages/carts/action/getCartItems";
import { addToCart, updateCart } from "@/_pages/carts/action/addTocart";
import {
  FAVORITES_UPDATED_EVENT,
  getFavoriteItems,
  toggleFavorite,
} from "@/_pages/favorites/action/favorites";
import { Button } from "@/shared";
import { Product } from "@/shared/api/product";
import { SafeImage } from "@/shared/ui/safeImage";
import { Heart, Minus, Plus } from "lucide-react";
import { memo, useEffect, useState } from "react";

type ProductCardProps = {
  product: Product;
};

export const ProductCard = memo(function ProductCard({
  product,
}: ProductCardProps) {
  const [quantity, setQuantity] = useState(0);
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    const updateProductState = () => {
      setQuantity(
        getItemsCart().find((item) => item.id === product.ID)?.quantity ?? 0,
      );
      setIsFavorite(
        getFavoriteItems().some((item) => item.id === product.ID),
      );
    };

    updateProductState();
    window.addEventListener(CART_UPDATED_EVENT, updateProductState);
    window.addEventListener(FAVORITES_UPDATED_EVENT, updateProductState);
    return () => {
      window.removeEventListener(CART_UPDATED_EVENT, updateProductState);
      window.removeEventListener(FAVORITES_UPDATED_EVENT, updateProductState);
    };
  }, [product.ID]);

  const addProduct = () => {
    addToCart({
      id: product.ID,
      nameProduct: product.NAME,
      quantity: 1,
      price: product.PRICE,
      imageUrl: product.IMAGE_URL,
    });
  };

  return (
    <article
      id={`product-${product.ID}`}
      className="flex flex-col justify-between rounded-2xl border border-gray-200 bg-white p-4 shadow-sm transition-shadow hover:shadow-md"
    >
      <div className="relative mb-4 flex h-48 w-full items-center justify-center rounded-xl bg-gray-50 p-4">
        <button
          type="button"
          aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
          aria-pressed={isFavorite}
          onClick={() =>
            toggleFavorite({ id: product.ID, nameProduct: product.NAME })
          }
          className="absolute right-3 top-3 z-10 text-red-500"
        >
          <Heart fill={isFavorite ? "currentColor" : "none"} />
        </button>
        <SafeImage
          src={product.IMAGE_URL}
          alt={product.NAME}
          loading="lazy"
          className="h-full w-full object-contain"
          fill
        />
      </div>

      <div className="mb-4 flex items-start justify-between gap-2">
        <h3
          className="line-clamp-2 text-base font-bold text-gray-900"
          title={product.NAME}
        >
          {product.NAME}
        </h3>
        <div className="flex shrink-0 items-center gap-1 text-sm font-medium text-gray-700">
          <span className="text-indigo-500">★</span>
          <span>{product.AVG_RATING.toFixed(1)}</span>
          <span className="text-xs text-gray-400">
            ({product.RATINGS_COUNT})
          </span>
        </div>
      </div>

      <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-2">
        <span className="text-lg font-extrabold text-gray-900">
          {product.PRICE} $
        </span>
        {quantity === 0 ? (
          <Button className="cursor-pointer" onClick={addProduct}>
            add to cart
          </Button>
        ) : (
          <div className="flex items-center gap-3 rounded-full border border-[#6C63FF]/50 px-3 py-1.5">
            <button
              type="button"
              aria-label={`Decrease ${product.NAME} quantity`}
              onClick={() => updateCart(product.ID, quantity - 1)}
              className="text-[#6C63FF]"
            >
              <Minus className="h-4 w-4" />
            </button>
            <span aria-live="polite" className="min-w-4 text-center text-sm">
              {quantity}
            </span>
            <button
              type="button"
              aria-label={`Increase ${product.NAME} quantity`}
              onClick={() => updateCart(product.ID, quantity + 1)}
              className="text-[#6C63FF]"
            >
              <Plus className="h-4 w-4" />
            </button>
          </div>
        )}
        <Button variant="outline" className="cursor-pointer">
          buy now
        </Button>
      </div>
    </article>
  );
});

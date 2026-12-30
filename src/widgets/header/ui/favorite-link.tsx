"use client";

import {
  FAVORITES_UPDATED_EVENT,
  getFavoriteItems,
} from "@/_pages/favorites/action/favorites";
import { Heart } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

export function FavoriteLink() {
  const [favoriteCount, setFavoriteCount] = useState(0);

  useEffect(() => {
    const updateFavoriteCount = () => {
      setFavoriteCount(getFavoriteItems().length);
    };

    updateFavoriteCount();
    window.addEventListener(FAVORITES_UPDATED_EVENT, updateFavoriteCount);
    return () =>
      window.removeEventListener(FAVORITES_UPDATED_EVENT, updateFavoriteCount);
  }, []);

  return (
    <Link
      href="/favorit"
      aria-label={`Favorites${favoriteCount ? `, ${favoriteCount} items` : ""}`}
      className="relative hover:text-blue-600"
    >
      <Heart className="h-8 w-8" aria-hidden="true" />
      {favoriteCount > 0 && (
        <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#170F49] px-1 text-xs font-bold text-white">
          {favoriteCount}
        </span>
      )}
    </Link>
  );
}

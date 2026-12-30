export type FavoriteItem = {
  id: number;
  nameProduct: string;
};

export const FAVORITES_UPDATED_EVENT = "update_favorites";

export const getFavoriteItems = (): FavoriteItem[] => {
  if (typeof window === "undefined") {
    return [];
  }

  const storedItems = localStorage.getItem("favorites");
  if (!storedItems) {
    return [];
  }

  const items: unknown = JSON.parse(storedItems);
  if (
    !Array.isArray(items) ||
    !items.every(
      (item) =>
        typeof item === "object" &&
        item !== null &&
        typeof item.id === "number" &&
        typeof item.nameProduct === "string",
    )
  ) {
    throw new Error("Stored favorite data is invalid.");
  }

  return items;
};

export const toggleFavorite = (favorite: FavoriteItem) => {
  const currentItems = getFavoriteItems();
  const isFavorite = currentItems.some((item) => item.id === favorite.id);
  const updatedItems = isFavorite
    ? currentItems.filter((item) => item.id !== favorite.id)
    : currentItems.concat(favorite);

  localStorage.setItem("favorites", JSON.stringify(updatedItems));
  window.dispatchEvent(new Event(FAVORITES_UPDATED_EVENT));
};

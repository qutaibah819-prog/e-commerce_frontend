export type CartItem = {
  nameProduct: string;
  id: number;
  quantity: number;
  price?: number;
  imageUrl?: string | null;
};

export type cartItems = CartItem;

export const CART_UPDATED_EVENT = "update_cart";

function isCartItem(value: unknown): value is CartItem {
  if (typeof value !== "object" || value === null) {
    return false;
  }

  const item = value as Record<string, unknown>;

  return (
    typeof item.nameProduct === "string" &&
    typeof item.id === "number" &&
    Number.isInteger(item.id) &&
    typeof item.quantity === "number" &&
    Number.isInteger(item.quantity) &&
    item.quantity > 0 &&
    (item.price === undefined || typeof item.price === "number") &&
    (item.imageUrl === undefined ||
      item.imageUrl === null ||
      typeof item.imageUrl === "string")
  );
}

export const getItemsCart = (): CartItem[] => {
  if (typeof window === "undefined") {
    return [];
  }

  const storedItems = localStorage.getItem("cart");
  if (!storedItems) {
    return [];
  }

  const items: unknown = JSON.parse(storedItems);
  if (!Array.isArray(items) || !items.every(isCartItem)) {
    throw new Error("Stored cart data is invalid.");
  }

  return items;
};

import { CART_UPDATED_EVENT, CartItem, getItemsCart } from "./getCartItems";

export const addToCart = (newItem: CartItem) => {
  const currentItems = getItemsCart();
  const existingItem = currentItems.find((item) => item.id === newItem.id);
  const updatedItems = existingItem
    ? currentItems.map((item) =>
        item.id === newItem.id
          ? {
              ...item,
              ...newItem,
              quantity: item.quantity + newItem.quantity,
            }
          : item,
      )
    : currentItems.concat(newItem);

  localStorage.setItem("cart", JSON.stringify(updatedItems));
  window.dispatchEvent(new Event(CART_UPDATED_EVENT));
};

export const updateCart = (id: number, quantity: number) => {
  if (!Number.isInteger(quantity)) {
    throw new RangeError("Cart quantity must be an integer.");
  }

  const currentItems = getItemsCart();
  const updatedItems =
    quantity <= 0
      ? currentItems.filter((item) => item.id !== id)
      : currentItems.map((item) =>
          item.id === id ? { ...item, quantity } : item,
        );

  localStorage.setItem("cart", JSON.stringify(updatedItems));
  window.dispatchEvent(new Event(CART_UPDATED_EVENT));
}
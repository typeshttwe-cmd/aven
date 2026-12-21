import { createLocalStore } from "@/lib/local-store";
import { isCart, MAX_QUANTITY, type Cart } from "./menu";

export const cartStore = createLocalStore<Cart>(
  "aven-demo-cafenea",
  {},
  isCart,
);

export function setQuantity(id: string, quantity: number) {
  const next = { ...cartStore.read() };
  if (quantity <= 0) delete next[id];
  else next[id] = Math.min(quantity, MAX_QUANTITY);
  cartStore.write(next);
}

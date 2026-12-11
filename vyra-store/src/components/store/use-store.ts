import { createContext, useContext } from "react";
import type { CartItem, Game } from "@/data/catalog";

export interface Store {
  cart: CartItem[];
  wishlist: string[];
  theme: string;
  cartOpen: boolean;
  quick: Game | null;
  add: (game: Game) => void;
  remove: (id: string) => void;
  quantity: (id: string, quantity: number) => void;
  wish: (game: Game) => void;
  toggleTheme: () => void;
  setCartOpen: (open: boolean) => void;
  setQuick: (game: Game | null) => void;
}

export const StoreContext = createContext<Store | null>(null);

export function useStore() {
  const store = useContext(StoreContext);
  if (!store) throw new Error("Store provider is required");
  return store;
}

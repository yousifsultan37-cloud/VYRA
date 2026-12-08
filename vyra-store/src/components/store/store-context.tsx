import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { toast } from "sonner";
import { addCartItem, getGameById, type CartItem, type Game } from "@/data/catalog";
interface Store {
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
const Context = createContext<Store | null>(null);
export function StoreProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const wishlistRef = useRef(wishlist);
  wishlistRef.current = wishlist;
  const [theme, setTheme] = useState("dark");
  const [ready, setReady] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [quick, setQuick] = useState<Game | null>(null);
  useEffect(() => {
    try {
      const savedCart: unknown = JSON.parse(
        localStorage.getItem("vyra-cart") ?? localStorage.getItem("rosebyte-cart") ?? "[]",
      );
      const savedWish: unknown = JSON.parse(
        localStorage.getItem("vyra-wishlist") ?? localStorage.getItem("rosebyte-wishlist") ?? "[]",
      );
      if (Array.isArray(savedCart))
        setCart(
          savedCart.filter(
            (item): item is CartItem =>
              typeof item?.id === "string" &&
              Number.isInteger(item?.quantity) &&
              item.quantity > 0 &&
              Boolean(getGameById(item.id)),
          ),
        );
      if (Array.isArray(savedWish))
        setWishlist(
          savedWish.filter((id): id is string => typeof id === "string" && Boolean(getGameById(id))),
        );
      setTheme(
        localStorage.getItem("vyra-theme") ??
          localStorage.getItem("rosebyte-theme") ??
          (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"),
      );
    } catch {
      toast.error("Saved shopping items could not be restored.");
    }
    setReady(true);
  }, []);
  useEffect(() => {
    document.documentElement.dataset["theme"] = theme;
    if (ready) {
      localStorage.setItem("vyra-theme", theme);
      localStorage.setItem("vyra-cart", JSON.stringify(cart));
      localStorage.setItem("vyra-wishlist", JSON.stringify(wishlist));
    }
  }, [cart, wishlist, theme, ready]);
  // Memoised so the context value keeps a stable identity while store state is unchanged.
  // Without this, every router navigation re-renders the whole provider and all consumers.
  const add = useCallback((game: Game) => {
    setCart((c) => addCartItem(c, game.id));
    setQuick(null);
    setCartOpen(true);
    toast.success(`${game.title} added to your cart`);
  }, []);
  const remove = useCallback((id: string) => {
    setCart((c) => c.filter((item) => item.id !== id));
    toast("Game removed from cart");
  }, []);
  const quantity = useCallback((id: string, n: number) => {
    if (n < 1) return;
    setCart((c) => c.map((item) => (item.id === id ? { ...item, quantity: n } : item)));
  }, []);
  const wish = useCallback((game: Game) => {
    const removing = wishlistRef.current.includes(game.id);
    setWishlist((w) =>
      w.includes(game.id) ? w.filter((id) => id !== game.id) : [...w, game.id],
    );
    toast(removing ? "Removed from wishlist" : "Added to wishlist");
  }, []);
  const toggleTheme = useCallback(() => setTheme((t) => (t === "dark" ? "light" : "dark")), []);
  const value: Store = useMemo(
    () => ({
      cart,
      wishlist,
      theme,
      cartOpen,
      quick,
      setCartOpen,
      setQuick,
      add,
      remove,
      quantity,
      wish,
      toggleTheme,
    }),
    [cart, wishlist, theme, cartOpen, quick, add, remove, quantity, wish, toggleTheme],
  );
  return <Context.Provider value={value}>{children}</Context.Provider>;
}
export function useStore() {
  const store = useContext(Context);
  if (!store) throw new Error("Store provider is required");
  return store;
}

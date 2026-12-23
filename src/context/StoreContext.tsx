"use client";

/**
 * حالة المتجر على جهة العميل: سلة التسوق وقائمة المفضلة.
 * تُحفظ في localStorage حتى تبقى بعد تحديث الصفحة.
 * لا يوجد أي خادم أو دفع حقيقي — هذا مشروع عرض تجريبي.
 *
 * Client-side store state: cart + wishlist, persisted to localStorage.
 * There is no backend and no real payment — this is a demo project.
 */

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
import { getProductById, type Product } from "@/data/products";

export interface CartItem {
  productId: string;
  /** Selected option value (size/capacity/...), if the product has options. */
  option?: string;
  color?: string;
  quantity: number;
}

/** Same product with different options/colors is a separate cart line. */
export function cartItemKey(item: Pick<CartItem, "productId" | "option" | "color">): string {
  return [item.productId, item.option ?? "", item.color ?? ""].join("|");
}

interface StoreContextValue {
  cartItems: CartItem[];
  wishlist: string[];
  cartCount: number;
  subtotal: number;
  addToCart: (product: Product, opts?: { option?: string; color?: string; quantity?: number }) => void;
  removeFromCart: (key: string) => void;
  setQuantity: (key: string, quantity: number) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;
}

const StoreContext = createContext<StoreContextValue | null>(null);

const CART_STORAGE_KEY = "noor-demo-cart";
const WISHLIST_STORAGE_KEY = "noor-demo-wishlist";

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  // Avoid overwriting saved state with the initial empty state on first render.
  const hydrated = useRef(false);

  useEffect(() => {
    setCartItems(readStorage<CartItem[]>(CART_STORAGE_KEY, []));
    setWishlist(readStorage<string[]>(WISHLIST_STORAGE_KEY, []));
    hydrated.current = true;
  }, []);

  useEffect(() => {
    if (!hydrated.current) return;
    window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
  }, [cartItems]);

  useEffect(() => {
    if (!hydrated.current) return;
    window.localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlist));
  }, [wishlist]);

  const addToCart = useCallback<StoreContextValue["addToCart"]>((product, opts) => {
    const quantity = opts?.quantity ?? 1;
    setCartItems((prev) => {
      const incoming: CartItem = {
        productId: product.id,
        option: opts?.option ?? product.options?.values[0],
        color: opts?.color ?? product.colors?.[0],
        quantity,
      };
      const key = cartItemKey(incoming);
      const existing = prev.find((item) => cartItemKey(item) === key);
      if (existing) {
        return prev.map((item) =>
          cartItemKey(item) === key
            ? { ...item, quantity: Math.min(item.quantity + quantity, 99) }
            : item,
        );
      }
      return [...prev, incoming];
    });
  }, []);

  const removeFromCart = useCallback((key: string) => {
    setCartItems((prev) => prev.filter((item) => cartItemKey(item) !== key));
  }, []);

  const setQuantity = useCallback((key: string, quantity: number) => {
    setCartItems((prev) =>
      quantity <= 0
        ? prev.filter((item) => cartItemKey(item) !== key)
        : prev.map((item) =>
            cartItemKey(item) === key
              ? { ...item, quantity: Math.min(quantity, 99) }
              : item,
          ),
    );
  }, []);

  const clearCart = useCallback(() => setCartItems([]), []);

  const toggleWishlist = useCallback((productId: string) => {
    setWishlist((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId],
    );
  }, []);

  const isWishlisted = useCallback(
    (productId: string) => wishlist.includes(productId),
    [wishlist],
  );

  const { cartCount, subtotal } = useMemo(() => {
    let count = 0;
    let total = 0;
    for (const item of cartItems) {
      const product = getProductById(item.productId);
      if (!product) continue;
      count += item.quantity;
      total += product.price * item.quantity;
    }
    return { cartCount: count, subtotal: total };
  }, [cartItems]);

  const value: StoreContextValue = {
    cartItems,
    wishlist,
    cartCount,
    subtotal,
    addToCart,
    removeFromCart,
    setQuantity,
    clearCart,
    toggleWishlist,
    isWishlisted,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error("useStore must be used inside <StoreProvider>");
  }
  return ctx;
}

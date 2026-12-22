import { createContext, useContext, useMemo } from "react";
import useLocalStorage from "../hooks/useLocalStorage.js";

const WishlistContext = createContext(null);

export function WishlistProvider({ children }) {
  const [wishlist, setWishlist] = useLocalStorage("shopeasy-wishlist", []);

  const isWishlisted = (id) => wishlist.some((p) => p.id === id);

  // Add the product if it is not saved yet, otherwise remove it
  const toggleWishlist = (product) =>
    setWishlist((prev) =>
      prev.some((p) => p.id === product.id)
        ? prev.filter((p) => p.id !== product.id)
        : [...prev, product]
    );

  const value = useMemo(() => ({ wishlist, isWishlisted, toggleWishlist }), [wishlist]);
  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>;
}

export const useWishlist = () => useContext(WishlistContext);

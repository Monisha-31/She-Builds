import { Link, NavLink } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";
import { useWishlist } from "../context/WishlistContext.jsx";
import useTheme from "../hooks/useTheme.js";

export default function Navbar() {
  const { totalCount } = useCart();
  const { wishlist } = useWishlist();
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="navbar">
      <Link to="/" className="logo">ShopEasy</Link>
      <nav aria-label="Main">
        <NavLink to="/" end>Products</NavLink>
        <NavLink to="/wishlist">
          Wishlist
          {wishlist.length > 0 && (
            <span className="badge" aria-label={`${wishlist.length} saved items`}>{wishlist.length}</span>
          )}
        </NavLink>
        <NavLink to="/cart">
          Cart
          {totalCount > 0 && (
            <span className="badge" aria-label={`${totalCount} items in cart`}>{totalCount}</span>
          )}
        </NavLink>
        <button type="button" className="btn btn-ghost" onClick={toggleTheme} aria-pressed={theme === "dark"}>
          {theme === "dark" ? "Light mode" : "Dark mode"}
        </button>
      </nav>
    </header>
  );
}

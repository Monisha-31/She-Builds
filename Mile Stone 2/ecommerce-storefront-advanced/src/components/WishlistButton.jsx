import { useWishlist } from "../context/WishlistContext.jsx";

export default function WishlistButton({ product }) {
  const { isWishlisted, toggleWishlist } = useWishlist();
  const active = isWishlisted(product.id);

  return (
    <button
      type="button"
      className={`wish-btn ${active ? "active" : ""}`}
      onClick={() => toggleWishlist(product)}
      aria-pressed={active}
      aria-label={active ? "Remove from wishlist" : "Add to wishlist"}
    >
      {active ? "♥" : "♡"}
    </button>
  );
}

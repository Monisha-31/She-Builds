import { Link } from "react-router-dom";
import { useWishlist } from "../context/WishlistContext.jsx";
import ProductCard from "../components/ProductCard.jsx";

export default function Wishlist() {
  const { wishlist } = useWishlist();

  if (wishlist.length === 0) {
    return (
      <section className="empty">
        <h1>Your wishlist is empty</h1>
        <p className="muted">Tap the heart on any product to save it here.</p>
        <Link to="/" className="btn btn-primary">Continue Shopping</Link>
      </section>
    );
  }

  return (
    <section aria-labelledby="wishlist-heading">
      <h1 id="wishlist-heading">Your wishlist</h1>
      <div className="grid">
        {wishlist.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}

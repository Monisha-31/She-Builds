import { Link, useParams } from "react-router-dom";
import useFetch from "../hooks/useFetch.js";
import { useCart } from "../context/CartContext.jsx";
import WishlistButton from "../components/WishlistButton.jsx";
import { Loader, ErrorMessage } from "../components/Status.jsx";
import { API_URL, formatPrice } from "../utils.js";

export default function ProductDetails() {
  const { id } = useParams();
  const { data: product, loading, error } = useFetch(`${API_URL}/products/${id}`);
  const { addToCart } = useCart();

  if (loading) return <Loader />;
  if (error) return <ErrorMessage message={error} />;
  // The API returns an empty response for ids that don't exist
  if (!product || !product.id) {
    return (
      <p className="status">
        Product not found. <Link to="/">Back to products</Link>
      </p>
    );
  }

  return (
    <article className="details">
      <div className="details-img">
        <img src={product.image} alt={product.title} />
      </div>
      <div>
        <Link to="/" className="back-link">Back to products</Link>
        <h1>{product.title}</h1>
        <p className="muted">Category: {product.category}</p>
        <p className="rating">{product.rating.rate} / 5 ({product.rating.count} reviews)</p>
        <p className="price price-lg">{formatPrice(product.price)}</p>
        <p className="description">{product.description}</p>
        <div className="actions">
          <button type="button" className="btn btn-primary" onClick={() => addToCart(product)}>
            Add to cart
          </button>
          <WishlistButton product={product} />
        </div>
      </div>
    </article>
  );
}

import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";
import WishlistButton from "./WishlistButton.jsx";
import { formatPrice } from "../utils.js";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const { id, title, price, image, rating } = product;

  return (
    <article className="card">
      <WishlistButton product={product} />
      <Link to={`/product/${id}`} className="card-link">
        <div className="card-img">
          <img src={image} alt={title} loading="lazy" />
        </div>
        <h3 className="card-title">{title}</h3>
      </Link>
      <p className="rating">{rating.rate} / 5 ({rating.count} reviews)</p>
      <div className="card-footer">
        <p className="price">{formatPrice(price)}</p>
        <button type="button" className="btn btn-primary" onClick={() => addToCart(product)}>
          Add to cart
        </button>
      </div>
    </article>
  );
}

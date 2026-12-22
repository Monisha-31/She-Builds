import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";
import { formatPrice } from "../utils.js";

export default function Cart() {
  const { items, changeQuantity, removeFromCart, totalPrice } = useCart();

  if (items.length === 0) {
    return (
      <section className="empty">
        <h1>Your cart is empty</h1>
        <p className="muted">Looks like you haven't added anything yet.</p>
        <Link to="/" className="btn btn-primary">Continue Shopping</Link>
      </section>
    );
  }

  return (
    <section aria-labelledby="cart-heading">
      <h1 id="cart-heading">Your cart</h1>
      <ul className="cart-list">
        {items.map(({ id, title, price, image, quantity }) => (
          <li key={id} className="cart-item">
            <img src={image} alt={title} />
            <div className="cart-info">
              <Link to={`/product/${id}`} className="cart-title">{title}</Link>
              <p className="muted">{formatPrice(price)} each</p>
            </div>
            <div className="qty" role="group" aria-label={`Quantity for ${title}`}>
              <button type="button" className="btn btn-ghost" onClick={() => changeQuantity(id, -1)}
                disabled={quantity === 1} aria-label="Decrease quantity">-</button>
              <span>{quantity}</span>
              <button type="button" className="btn btn-ghost" onClick={() => changeQuantity(id, 1)}
                aria-label="Increase quantity">+</button>
            </div>
            <p className="price">{formatPrice(price * quantity)}</p>
            <button type="button" className="btn btn-danger" onClick={() => removeFromCart(id)}>
              Remove
            </button>
          </li>
        ))}
      </ul>
      <p className="grand-total">Grand total: <strong>{formatPrice(totalPrice)}</strong></p>
      <div className="cart-actions">
        <Link to="/" className="btn btn-ghost">Continue Shopping</Link>
        <Link to="/checkout" className="btn btn-primary">Proceed to checkout</Link>
      </div>
    </section>
  );
}

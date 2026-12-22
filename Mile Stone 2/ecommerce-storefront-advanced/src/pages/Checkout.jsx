import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";
import { formatPrice } from "../utils.js";

// [field name, label, input type]
const FIELDS = [
  ["name", "Full name", "text"],
  ["email", "Email", "email"],
  ["phone", "Phone number", "tel"],
  ["address", "Address", "text"],
  ["city", "City", "text"],
  ["postal", "Postal code", "text"],
];

const emptyForm = { name: "", email: "", phone: "", address: "", city: "", postal: "" };

function validate(v) {
  const errors = {};
  if (!v.name.trim()) errors.name = "Enter your full name.";
  if (!/^\S+@\S+\.\S+$/.test(v.email)) errors.email = "Enter a valid email address.";
  if (!/^\d{10,15}$/.test(v.phone)) errors.phone = "Enter a phone number with 10 to 15 digits.";
  if (!v.address.trim()) errors.address = "Enter your address.";
  if (!v.city.trim()) errors.city = "Enter your city.";
  if (!v.postal.trim()) errors.postal = "Enter your postal code.";
  return errors;
}

export default function Checkout() {
  const { items, totalPrice, clearCart } = useCart();
  const [values, setValues] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [order, setOrder] = useState(null);

  const handleChange = (e) => setValues((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      document.getElementById(FIELDS.find(([name]) => found[name])[0]).focus();
      return;
    }
    // The order is simulated: nothing is sent to a server
    setOrder({ id: Date.now().toString().slice(-8), name: values.name.trim(), total: totalPrice });
    clearCart();
  };

  if (order) {
    return (
      <section className="empty">
        <h1>Thank you, {order.name}!</h1>
        <p>Your order <strong>#{order.id}</strong> for {formatPrice(order.total)} has been placed.</p>
        <p className="muted">This is a demo store, so no payment was taken.</p>
        <Link to="/" className="btn btn-primary">Continue Shopping</Link>
      </section>
    );
  }

  if (items.length === 0) {
    return (
      <section className="empty">
        <h1>Nothing to check out</h1>
        <p className="muted">Add something to your cart first.</p>
        <Link to="/" className="btn btn-primary">Continue Shopping</Link>
      </section>
    );
  }

  return (
    <section aria-labelledby="checkout-heading">
      <h1 id="checkout-heading">Checkout</h1>
      <div className="checkout">
        <form onSubmit={handleSubmit} noValidate className="checkout-form">
          {FIELDS.map(([name, label, type]) => (
            <div className="control" key={name}>
              <label htmlFor={name}>{label}</label>
              <input id={name} name={name} type={type} value={values[name]} onChange={handleChange}
                aria-invalid={errors[name] ? "true" : "false"} aria-describedby={`${name}-error`} />
              <p className="field-error" id={`${name}-error`} role="alert">{errors[name]}</p>
            </div>
          ))}
          <button type="submit" className="btn btn-primary">Place order</button>
        </form>

        <aside className="summary" aria-label="Order summary">
          <h2>Order summary</h2>
          <ul>
            {items.map(({ id, title, price, quantity }) => (
              <li key={id}>
                <span>{title} x {quantity}</span>
                <span>{formatPrice(price * quantity)}</span>
              </li>
            ))}
          </ul>
          <p className="grand-total">Total: <strong>{formatPrice(totalPrice)}</strong></p>
        </aside>
      </div>
    </section>
  );
}

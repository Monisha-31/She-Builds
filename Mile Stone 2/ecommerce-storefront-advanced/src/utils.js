export const API_URL = "https://fakestoreapi.com";

const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
export const formatPrice = (value) => usd.format(value);

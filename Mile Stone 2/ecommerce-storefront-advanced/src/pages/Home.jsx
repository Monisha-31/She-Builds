import { useMemo, useState } from "react";
import useFetch from "../hooks/useFetch.js";
import ProductCard from "../components/ProductCard.jsx";
import Pagination from "../components/Pagination.jsx";
import { Loader, ErrorMessage } from "../components/Status.jsx";
import { API_URL } from "../utils.js";

const PAGE_SIZE = 8;

export default function Home() {
  const [category, setCategory] = useState("all");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("none");
  const [page, setPage] = useState(1);

  const { data: categories } = useFetch(`${API_URL}/products/categories`);
  const productsUrl =
    category === "all"
      ? `${API_URL}/products`
      : `${API_URL}/products/category/${encodeURIComponent(category)}`;
  const { data: products, loading, error } = useFetch(productsUrl);

  // Search by title, then sort by price (done in the browser)
  const visibleProducts = useMemo(() => {
    const term = search.trim().toLowerCase();
    const filtered = (products || []).filter((p) => p.title.toLowerCase().includes(term));
    if (sort === "low") return [...filtered].sort((a, b) => a.price - b.price);
    if (sort === "high") return [...filtered].sort((a, b) => b.price - a.price);
    return filtered;
  }, [products, search, sort]);

  const totalPages = Math.ceil(visibleProducts.length / PAGE_SIZE);
  const pageItems = visibleProducts.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  // Any change to the filters sends the shopper back to page 1
  const handleChange = (setter) => (e) => {
    setter(e.target.value);
    setPage(1);
  };

  const goToPage = (n) => {
    setPage(n);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <section aria-labelledby="products-heading">
      <h1 id="products-heading">Products</h1>

      <div className="controls">
        <div className="control">
          <label htmlFor="search">Search</label>
          <input id="search" type="search" placeholder="Search by title"
            value={search} onChange={handleChange(setSearch)} />
        </div>
        <div className="control">
          <label htmlFor="category">Category</label>
          <select id="category" value={category} onChange={handleChange(setCategory)}>
            <option value="all">All categories</option>
            {(categories || []).map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>
        <div className="control">
          <label htmlFor="sort">Sort by price</label>
          <select id="sort" value={sort} onChange={handleChange(setSort)}>
            <option value="none">Default</option>
            <option value="low">Low to high</option>
            <option value="high">High to low</option>
          </select>
        </div>
      </div>

      {loading && <Loader />}
      {error && <ErrorMessage message={error} />}
      {!loading && !error && visibleProducts.length === 0 && (
        <p className="status">No products match your search.</p>
      )}

      <div className="grid">
        {!loading && !error && pageItems.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {!loading && !error && (
        <Pagination page={page} totalPages={totalPages} onChange={goToPage} />
      )}
    </section>
  );
}

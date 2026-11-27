import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchParams, setSearchParams] = useSearchParams();

  const category = searchParams.get("category") || "all";

  useEffect(() => {
    const controller = new AbortController();

    async function loadProducts() {
      try {
        const res = await fetch("https://fakestoreapi.com/products", {
          signal: controller.signal,
        });
        if (!res.ok) throw new Error(`Request failed (${res.status})`);

        const data = await res.json();
        setProducts(data);
      } catch (err) {
        if (err.name === "AbortError") return;
        setError(err.message);
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    loadProducts();

    return () => controller.abort();
  }, []);

  const categories = ["all", ...new Set(products.map((p) => p.category))];
  const visible =
    category === "all" ? products : products.filter((p) => p.category === category);

  function handleCategory(value) {
    if (value === "all") {
      setSearchParams({});
    } else {
      setSearchParams({ category: value });
    }
  }

  if (loading) return <p>Loading...</p>;
  if (error) return <p className="text-red-600">Error: {error}</p>;

  return (
    <section>
      <h1 className="mb-4 text-3xl font-bold">Products</h1>

      <div className="mb-5 flex flex-wrap gap-2">
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => handleCategory(c)}
            className={`rounded-full border px-4 py-1.5 text-sm capitalize transition-colors ${
              c === category
                ? "border-blue-500 bg-blue-500 text-white"
                : "border-gray-300 bg-white hover:bg-gray-50"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      {visible.length === 0 && <p>No products in this category.</p>}

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {visible.map((product) => (
          <Link
            key={product.id}
            to={`/products/${product.id}`}
            className="flex flex-col gap-2 rounded-xl bg-white p-4 shadow-sm transition-transform hover:-translate-y-1 hover:shadow-md"
          >
            <img
              src={product.image}
              alt={product.title}
              className="h-44 object-contain"
            />
            <h3 className="line-clamp-2 text-sm font-medium">{product.title}</h3>
            <p className="font-bold text-green-600">${product.price}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
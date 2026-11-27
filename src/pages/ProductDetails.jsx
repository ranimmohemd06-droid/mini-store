import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [result, setResult] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    async function loadProduct() {
      try {
        const res = await fetch(`https://fakestoreapi.com/products/${id}`, {
          signal: controller.signal,
        });
        if (!res.ok) throw new Error(`Request failed (${res.status})`);

        const text = await res.text();
        if (!text) throw new Error("Product not found");

        setResult({ id, product: JSON.parse(text) });
      } catch (err) {
        if (err.name === "AbortError") return;
        setResult({ id, error: err.message });
      }
    }

    loadProduct();

    return () => controller.abort();
  }, [id]);

  const current = result && result.id === id ? result : null;

  return (
    <section>
      <button
        onClick={() => navigate(-1)}
        className="mb-4 rounded-lg bg-gray-200 px-4 py-2 hover:bg-gray-300"
      >
        ← Back
      </button>

      {!current && <p>Loading...</p>}
      {current?.error && <p className="text-red-600">Error: {current.error}</p>}

      {current?.product && (
        <div className="grid items-start gap-8 md:grid-cols-[1fr_2fr]">
          <img
            src={current.product.image}
            alt={current.product.title}
            className="max-h-96 w-full rounded-xl bg-white object-contain p-4"
          />
          <div>
            <span className="inline-block rounded-full border border-gray-300 bg-white px-3 py-1 text-sm capitalize">
              {current.product.category}
            </span>
            <h1 className="my-3 text-3xl font-bold">{current.product.title}</h1>
            <p className="mb-3 text-xl font-bold text-green-600">
              ${current.product.price}
            </p>
            <p className="text-gray-700">{current.product.description}</p>
          </div>
        </div>
      )}
    </section>
  );
}
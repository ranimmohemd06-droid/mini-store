import { Link } from "react-router-dom";

export default function Home() {
  return (
    <section className="py-16 text-center">
      <h1 className="mb-3 text-4xl font-bold">Welcome to Mini Store</h1>
      <p className="mb-6 text-gray-600">
        Browse our products and find something you like.
      </p>
      <Link
        to="/products"
        className="inline-block rounded-lg bg-blue-500 px-5 py-2.5 text-white hover:bg-blue-600"
      >
        Shop now
      </Link>
    </section>
  );
}

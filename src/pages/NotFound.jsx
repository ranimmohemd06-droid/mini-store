import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="py-16 text-center">
      <h1 className="mb-2 text-6xl font-bold">404</h1>
      <p className="mb-6 text-gray-600">Page not found.</p>
      <Link
        to="/"
        className="inline-block rounded-lg bg-blue-500 px-5 py-2.5 text-white hover:bg-blue-600"
      >
        Back to Home
      </Link>
    </section>
  );
}

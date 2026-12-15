import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center px-6 text-center">
      <div>
        <p className="font-mono text-sm text-sky-300">$ curl -I {typeof window !== "undefined" ? window.location.pathname : ""}</p>
        <h1 className="mt-4 font-display text-8xl font-bold text-gradient md:text-9xl">404</h1>
        <p className="mt-4 text-xl text-slate-300">This route failed its verifier.</p>
        <p className="mt-2 text-slate-500">The page you're looking for doesn't exist.</p>
        <Link to="/" className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-semibold text-ink hover:bg-sky-100">
          <ArrowLeft size={18} /> Back to home
        </Link>
      </div>
    </main>
  );
}

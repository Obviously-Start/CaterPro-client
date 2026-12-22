import Link from "next/link";

export default function NotFound() {
  return (
    <main className="grid min-h-[60vh] place-content-center gap-4 text-center">
      <h1 className="text-5xl font-bold">404</h1>
      <p>This page could not be found.</p>
      <Link href="/" className="rounded-xl bg-emerald-700 px-6 py-3 font-semibold text-white">Back to Home</Link>
    </main>
  );
}
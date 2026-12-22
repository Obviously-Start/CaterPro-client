import Link from "next/link";

export default function Unauthorized() {
  return (
    <main className="grid min-h-[60vh] place-content-center gap-4 text-center">
      <h1 className="text-3xl font-bold">Access Denied</h1>
      <p>You do not have permission to view this page.</p>
      <Link href="/" className="rounded-xl bg-emerald-700 px-6 py-3 font-semibold text-white">Back to Home</Link>
    </main>
  );
}
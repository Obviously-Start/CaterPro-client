"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/api";

type Category = { _id: string; name: string; description?: string };

export default function CategoriesPage() {
  const [items, setItems] = useState<Category[]>([]);
  const [message, setMessage] = useState("");

  const load = () =>
    api("/api/admin/catalog/categories")
      .then((json) => setItems(json.data || json.categories || []))
      .catch((e) => setMessage(e.message));

  useEffect(() => { load(); }, []);

  const run = async (path: string, method: string, body?: unknown) => {
    try {
      await api(path, method, body);
      setMessage("Saved.");
      await load();
    } catch (e) {
      setMessage((e as Error).message);
    }
  };

  const create = (form: FormData) =>
    run("/api/categories", "POST", { name: form.get("name"), description: form.get("description") });

  const rename = (c: Category) => {
    const name = window.prompt("New name", c.name);
    if (name) run(`/api/categories/${c._id}`, "PATCH", { name });
  };

  return (
    <main className="space-y-4 p-6">
      <h1 className="text-2xl font-bold">Categories</h1>
      <form action={create} className="flex flex-wrap gap-2">
        <input name="name" required minLength={2} placeholder="Name" aria-label="Name" className="rounded-xl border px-4 py-2" />
        <input name="description" placeholder="Description" aria-label="Description" className="rounded-xl border px-4 py-2" />
        <button className="rounded-xl bg-emerald-700 px-5 py-2 font-semibold text-white">Add</button>
      </form>
      {message && <p role="status">{message}</p>}
      {items.map((c) => (
        <div key={c._id} className="flex items-center justify-between rounded-2xl border p-4">
          <p className="font-semibold">{c.name}</p>
          <div className="flex gap-3">
            <button onClick={() => rename(c)} className="text-emerald-700">Edit</button>
            <button onClick={() => window.confirm("Delete this category?") && run(`/api/categories/${c._id}`, "DELETE")} className="text-red-600">Delete</button>
          </div>
        </div>
      ))}
    </main>
  );
}
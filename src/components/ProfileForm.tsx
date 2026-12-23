"use client";

import { useState } from "react";
import { authClient } from "@/lib/auth-client";

export default function ProfileForm() {
  const { data, isPending } = authClient.useSession();
  const [message, setMessage] = useState("");

  if (isPending) return <p className="p-6">Loading...</p>;
  if (!data) return <p className="p-6">Please log in.</p>;

  const save = async (form: FormData) => {
    const { error } = await authClient.updateUser({
      name: String(form.get("name")).trim(),
      image: String(form.get("image")).trim(),
    });
    setMessage(error ? error.message || "Update failed." : "Profile updated.");
  };

  return (
    <main className="max-w-lg space-y-4 p-6">
      <h1 className="text-2xl font-bold">My Profile</h1>
      <p>{data.user.email}</p>
      <form action={save} className="space-y-3">
        <input name="name" required minLength={2} defaultValue={data.user.name} aria-label="Name" className="w-full rounded-xl border px-4 py-3" />
        <input name="image" type="url" defaultValue={data.user.image || ""} placeholder="Profile image URL" aria-label="Image URL" className="w-full rounded-xl border px-4 py-3" />
        <button className="rounded-xl bg-emerald-700 px-6 py-3 font-semibold text-white hover:bg-emerald-800">Save</button>
      </form>
      {message && <p role="status">{message}</p>}
    </main>
  );
}
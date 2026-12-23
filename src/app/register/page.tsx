
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import { UserPlus, Mail, Lock, User, ArrowRight } from "lucide-react";

export default function RegisterPage() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [error, setError] = useState("");

  const handleRegister = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const result = await authClient.signUp.email({
        name: name.trim(),
        email: email.trim(),
        password,
        callbackURL: `${window.location.origin}/dashboard`,
      });

      if (result.error) {
        setError(result.error.message || "Registration failed.");
        return;
      }

      window.location.assign(`${window.location.origin}/dashboard`);
    } catch (err) {
      console.error("Registration error:", err);
      setError("Unable to register. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleRegister = async () => {
    setError("");
    setGoogleLoading(true);

    try {
      const result = await authClient.signIn.social({
        provider: "google",
        callbackURL: `${window.location.origin}/dashboard`,
        errorCallbackURL: `${window.location.origin}/register`,
      });

      if (result.error) {
        setError(result.error.message || "Google registration failed.");
        setGoogleLoading(false);
      }
    } catch (err) {
      console.error("Google registration error:", err);
      setError("Google registration failed. Please try again.");
      setGoogleLoading(false);
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#0B0B0B] px-4 py-20">
      <div className="w-full max-w-md rounded-2xl border border-white/10 bg-[#151515] p-7 shadow-2xl sm:p-9">
        <div className="mb-8 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-xl bg-[#D5A653]/10 text-[#E8B968]">
            <UserPlus size={27} />
          </div>

          <h1 className="mt-5 text-3xl font-bold text-white">
            Create Account
          </h1>

          <p className="mt-2 text-sm text-white/55">
            Join CaterPro and make every occasion special.
          </p>
        </div>

        <form onSubmit={handleRegister} className="space-y-5">
          <div>
            <label className="mb-2 block text-sm font-medium text-white/80">
              Full Name
            </label>

            <div className="flex items-center gap-3 rounded-lg border border-white/10 bg-[#0B0B0B] px-4">
              <User size={18} className="text-[#D5A653]" />

              <input
                required
                minLength={2}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name"
                className="h-12 w-full bg-transparent text-sm text-white outline-none placeholder:text-white/30"
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-white/80">
              Email Address
            </label>

            <div className="flex items-center gap-3 rounded-lg border border-white/10 bg-[#0B0B0B] px-4">
              <Mail size={18} className="text-[#D5A653]" />

              <input
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="h-12 w-full bg-transparent text-sm text-white outline-none placeholder:text-white/30"
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-white/80">
              Password
            </label>

            <div className="flex items-center gap-3 rounded-lg border border-white/10 bg-[#0B0B0B] px-4">
              <Lock size={18} className="text-[#D5A653]" />

              <input
                required
                type="password"
                minLength={8}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Create a password"
                className="h-12 w-full bg-transparent text-sm text-white outline-none placeholder:text-white/30"
              />
            </div>

            <p className="mt-2 text-xs text-white/40">
              Password must contain at least 8 characters.
            </p>
          </div>

          {error && (
            <p className="rounded-lg border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-400">
              {error}
            </p>
          )}

          <button
            disabled={loading || googleLoading}
            type="submit"
            className="primary-button flex h-12 w-full items-center justify-center gap-2 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "Creating Account..." : "Create Account"}
            {!loading && <ArrowRight size={18} />}
          </button>
        </form>

        <div className="my-6 flex items-center gap-3">
          <div className="h-px flex-1 bg-white/10" />
          <span className="text-xs text-white/40">OR</span>
          <div className="h-px flex-1 bg-white/10" />
        </div>

        <button
          type="button"
          disabled={loading || googleLoading}
          onClick={handleGoogleRegister}
          className="flex h-12 w-full items-center justify-center gap-3 rounded-lg border border-white/15 text-sm font-semibold text-white transition hover:border-[#D5A653] hover:bg-white/5 disabled:cursor-not-allowed disabled:opacity-60"
        >
          <span className="text-lg font-bold">G</span>
          {googleLoading ? "Connecting to Google..." : "Continue with Google"}
        </button>

        <p className="mt-7 text-center text-sm text-white/55">
          Already have an account?{" "}
          <Link
            href="/login"
            className="font-semibold text-[#E8B968] hover:underline"
          >
            Sign In
          </Link>
        </p>
      </div>
    </main>
  );
}

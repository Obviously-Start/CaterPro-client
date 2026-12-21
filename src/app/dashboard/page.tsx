
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import { LoaderCircle } from "lucide-react";

export default function DashboardRedirectPage() {
  const router = useRouter();
  const [message, setMessage] = useState("Checking your account...");

  useEffect(() => {
    const checkUserRole = async () => {
      try {
        const result = await authClient.getSession();

        if (result.error || !result.data?.user) {
          router.replace("/login");
          return;
        }

        const user = result.data.user as { role?: string };
        const role = user.role?.toLowerCase();

        if (role === "admin") {
          router.replace("/dashboard/admin");
        } else if (role === "manager") {
          router.replace("/dashboard/manager");
        } else if (role === "customer") {
          router.replace("/dashboard/customer");
        } else {
          setMessage("Your account role could not be identified.");
        }
      } catch {
        setMessage("Unable to verify your account. Please try again.");
      }
    };

    checkUserRole();
  }, [router]);

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#0B0B0B] px-4">
      <div className="text-center">
        <LoaderCircle
          size={38}
          className="mx-auto animate-spin text-[#D5A653]"
        />
        <p className="mt-5 text-sm text-white/70">{message}</p>
      </div>
    </main>
  );
}

import { Suspense } from "react";
import EditPackageClient from "./EditPackageClient";

export default function EditPackagePage() {
  return (
    <Suspense
      fallback={
        <main className="flex min-h-screen items-center justify-center bg-[#0B0B0B] text-white">
          Loading package editor...
        </main>
      }
    >
      <EditPackageClient />
    </Suspense>
  );
}